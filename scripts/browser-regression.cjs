const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const playwright = require(process.env.PLANETENUHR_PLAYWRIGHT || 'playwright');
const root = path.resolve(__dirname, '..');
const moonReference = JSON.parse(fs.readFileSync(path.join(__dirname, 'baselines/moon-direction-model.json'), 'utf8'));

/** Serves local dashboard files through browser routing without a network listener.
 * @param {import('playwright').Route} route Intercepted browser request.
 * @param {string} origin Synthetic local origin.
 * @param {string} [prefix=''] Optional hosting subdirectory.
 * @returns {Promise<void>} Fulfilled local file or blocked external request.
 */
async function serveDashboard(route, origin, prefix = ''){
  const url = new URL(route.request().url());
  if (url.origin !== origin) {
    await route.abort();
    return;
  }
  let pathname = url.pathname;
  if (prefix) {
    if (!pathname.startsWith(prefix + '/')) {
      await route.fulfill({status:404,body:''});
      return;
    }
    pathname = pathname.slice(prefix.length);
  }
  if (pathname === '/') {
    pathname = '/index.html';
  }
  const file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep)) {
    await route.fulfill({status:403,body:''});
    return;
  }
  try {
    const body = await fs.promises.readFile(file);
    const types = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json',
      '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.woff2':'font/woff2'};
    await route.fulfill({status:200,body,contentType:types[path.extname(file)] || 'application/octet-stream'});
  } catch (error) {
    await route.fulfill({status:404,body:''});
  }
}

/** Delays the three-body deep link until the visitor has moved the dashboard.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Local dashboard origin.
 * @returns {Promise<void>} Resolves after checking scroll position and the first scenario click.
 */
async function checkInitialViewport(browser, origin){
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  const errors = [];
  const template = Promise.withResolvers();
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    if (new URL(route.request().url()).pathname === '/templates/three-body.html') {
      await template.promise;
    }
    await serveDashboard(route, origin);
  });
  try {
    await page.goto(origin + '/?lang=de&topic=all&card=three_body', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => document.documentElement.scrollHeight > 4000);
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 360);
    await page.waitForFunction(() => window.scrollY > 0);
    const position = await page.evaluate(() => window.scrollY);
    template.resolve();
    const solar = page.locator('button[data-scenario="solar-system"]');
    await solar.waitFor();
    // Cover the last scheduled deep-link correction at 1600 ms.
    await page.waitForTimeout(1800);
    assert.equal(await page.evaluate(() => window.scrollY), position, 'Late card stole the viewport');
    await solar.evaluate(button => button.scrollIntoView({block:'center'}));
    const before = await page.evaluate(() => window.scrollY);
    await solar.click();
    assert.equal(await solar.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.evaluate(() => window.scrollY), before);
    assert.deepEqual(errors, []);
  } finally {
    template.resolve();
    await page.close();
  }
}

/** Checks real application wiring across languages, locations and browser zones.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @param {string} language UI language.
 * @param {string} browserZone Browser's own time zone, independent of the selected city.
 * @returns {Promise<void>} Resolves when all rendered regression checks pass.
 */
async function checkDashboard(browser, url, language, browserZone){
  const page = await browser.newPage({timezoneId:browserZone, viewport:{width:1024,height:900}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('dialog', dialog => {
    errors.push(dialog.message());
    return dialog.dismiss();
  });
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    // Only this integration test needs the live controllers scoped to initializeDashboard().
    const entry = await fs.promises.readFile(path.join(root,'js/core/app.js'),'utf8');
    const end = entry.lastIndexOf('\n}',entry.indexOf('initializeDashboard().catch'));
    assert.ok(end > 0,'Dashboard initialization boundary is missing');
    const bindings = `
      window.dashboardTest = {
        dashboardContext, refreshDateDrivenTiles, fmtTimeOnly, moonDirection, milkyWayCard, t,
        formatDateStamp, eclipseVisibilityForLocation, moonNodesController, earthMoonController,
        localizedEclipseCalendarTitle
      };`;
    await page.route('**/js/core/app.js?*',route => route.fulfill({
      contentType:'application/javascript',body:entry.slice(0,end) + bindings + entry.slice(end)
    }));
    await page.clock.setFixedTime(new Date('2026-11-05T12:00:00Z'));
    await page.goto(url + '/?topic=all&lang=' + language + '&date=20261105&place=berlin', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => Boolean(window.dashboardTest));
    await page.locator('#moonIcon [data-moon-shadow]').waitFor({state:'attached'});
    const moonLabels = await page.evaluate(language => {
      const translations = window.PLANETENUHR_TRANSLATIONS[language];
      const jupiter = document.getElementById('jupiterSystem');
      const planetaryLabels = Array.from(document.querySelectorAll('#planetSystems [data-planetary-moon-label]'));
      return {
        jupiterMarkers:Array.from(jupiter.querySelectorAll('[data-jupiter-moon]'), node => node.textContent),
        jupiterLabels:Array.from(jupiter.querySelectorAll('[data-jupiter-label]'), node => node.textContent),
        expectedJupiterLabels:window.PLANETENUHR_JUPITER_MOONS.map(moon => translations['moon_' + moon.key]),
        planetaryLabels:planetaryLabels.map(node => node.textContent),
        expectedPlanetaryLabels:planetaryLabels.map(node => translations['moon_' + node.dataset.moon] ?? node.dataset.moon)
      };
    }, language);
    assert.deepEqual(moonLabels.jupiterMarkers, Array(10).fill(''), 'Jupiter moon markers contain no text');
    assert.deepEqual(moonLabels.jupiterLabels, moonLabels.expectedJupiterLabels, 'One localized label per Jupiter moon');
    assert.ok(moonLabels.planetaryLabels.length > 0);
    assert.deepEqual(moonLabels.planetaryLabels, moonLabels.expectedPlanetaryLabels, 'Other planetary moon labels stay localized');
    const calendarTitle = page.locator('#calendarMonthTitle');
    const expectedMonths = await page.evaluate(language => [10, 11, 12].map(month =>
      new Date(2026, month, 1).toLocaleDateString(language, {month:'long',year:'numeric'})), language);
    await page.locator('[data-calendar-filter="season"]').evaluate(button => button.click());
    const upcoming = await page.locator('#calendarNext').textContent();
    assert.ok(await calendarTitle.isVisible());
    assert.equal(await calendarTitle.textContent(), expectedMonths[0]);
    await page.locator('#btnSolarNextMonth').click();
    assert.ok(await calendarTitle.isVisible(), 'The month must be visible in the list view');
    assert.equal(await calendarTitle.textContent(), expectedMonths[1]);
    assert.equal(await page.locator('#calendarNext').textContent(), upcoming,
      'The visible month changes even when the next event stays the same');
    await page.locator('#btnCalendarViewMonth').evaluate(button => button.click());
    await page.locator('#btnSolarNextMonth').click();
    assert.ok(await calendarTitle.isVisible());
    assert.equal(await calendarTitle.textContent(), expectedMonths[2]);
    assert.equal(await page.locator('#calendarMonthGrid .is-selected-month-day [data-calendar-day-number]').textContent(), '5');
    await page.locator('#btnSolarPrevMonth').click();
    assert.equal(await calendarTitle.textContent(), expectedMonths[1]);
    await page.locator('#btnSolarPrevMonth').click();
    assert.equal(await calendarTitle.textContent(), expectedMonths[0]);
    await page.locator('#btnCalendarViewList').evaluate(button => button.click());
    for (const place of ['berlin','new_york','sydney']) {
      const result = await page.evaluate(place => {
        const {dashboardContext,refreshDateDrivenTiles,fmtTimeOnly} = window.dashboardTest;
        dashboardContext.setLocationKey(place);
        refreshDateDrivenTiles('location');
        const context = dashboardContext.snapshot();
        const sunrise = window.PLANETENUHR_SOLAR_VISIBILITY.solarEventUtc(context.date, context.location.latitude, context.location.longitude, 90.833, true);
        const options = {hour:'2-digit',minute:'2-digit',hour12:false,timeZone:context.timeZone};
        return {
          clock:fmtTimeOnly(new Date('2026-11-05T12:00:00Z')),
          expectedClock:new Date('2026-11-05T12:00:00Z').toLocaleTimeString(context.language, options),
          sunrise:document.getElementById('sunriseTime').textContent,
          expectedSunrise:sunrise.toLocaleTimeString(context.language, options)
        };
      }, place);
      assert.equal(result.clock, result.expectedClock, language + '/' + place + ': clock zone');
      assert.equal(result.sunrise, result.expectedSunrise, language + '/' + place + ': sunrise zone');
    }
    const moonCases = moonReference.samples.filter(sample => sample.language === language);
    for (const sample of moonCases) {
      const actual = await page.evaluate(sample => {
        const {moonDirection} = window.dashboardTest;
        const location = window.PLANETENUHR_LOCATIONS.find(city => city.key === sample.key);
        const date = new Date(sample.iso);
        return {
          direction:moonDirection.lookDirection(date, location),
          reference:moonDirection.referenceDate(date, location).toISOString(),
          label:moonDirection.directionLabel(date, location)
        };
      }, sample);
      assert.equal(actual.direction.directionLabel, sample.direction.directionLabel);
      assert.equal(actual.direction.altitudeText, sample.direction.altitudeText);
      assert.ok(Math.abs(actual.direction.azimuthDeg - sample.direction.azimuthDeg) < 1e-8);
      assert.equal(actual.reference, sample.reference);
      assert.equal(actual.label, sample.label);
    }
    const milkyWay = await page.evaluate(() => {
      const translations = window.PLANETENUHR_TRANSLATIONS;
      const config = window.PLANETENUHR_MILKY_WAY_CONFIG;
      // The existing instance must use its injected dependencies, even if globals change.
      window.PLANETENUHR_TRANSLATIONS = undefined;
      window.PLANETENUHR_MILKY_WAY_CONFIG = undefined;
      try {
        const {milkyWayCard,t} = window.dashboardTest;
        milkyWayCard.render(t);
        const button = document.querySelector('#milkyWayTopics [data-topic-id="center"]');
        button.click();
        return {
          title:document.getElementById('milkyWayTopicTitle').textContent,
          expected:t.milky_center_title,
          selected:button.getAttribute('aria-pressed'),
          width:document.querySelector('[data-help-key="milky_way"]').getBoundingClientRect().width
        };
      } finally {
        window.PLANETENUHR_TRANSLATIONS = translations;
        window.PLANETENUHR_MILKY_WAY_CONFIG = config;
      }
    });
    assert.equal(milkyWay.title, milkyWay.expected);
    assert.equal(milkyWay.selected, 'true');
    assert.ok(milkyWay.width > 0, 'Milky Way card must retain visible geometry');
    const conjunction = page.locator('[data-help-key="conjunctions"]');
    await conjunction.locator('#btnConjunctionCalculation').evaluate(button => button.click());
    const diagram = conjunction.locator('.conjunction-calc-diagram > svg');
    await diagram.waitFor({state:'visible'});
    const earth = diagram.locator('.earth-globe');
    const moonCardEarth = page.locator('#earthMoonGlobe .earth-globe');
    assert.equal(await earth.locator('[data-earth-shadow]').count(), 1);
    assert.notEqual(await earth.locator('clipPath').getAttribute('id'), await moonCardEarth.locator('clipPath').getAttribute('id'));
    for (const planet of ['mars', 'jupiter']) {
      const disc = diagram.locator('[data-body="' + planet + '"] [data-body-disc]');
      const surface = await disc.evaluate(node => ({fill:getComputedStyle(node).fill,width:node.getBoundingClientRect().width}));
      assert.ok(surface.fill.includes('-' + planet + '-ground'), planet + ': shaded surface');
      assert.ok(surface.width > 10, planet + ': visible globe');
    }
    const multipleConjunctions = await page.evaluate(() => {
      const {dashboardContext,refreshDateDrivenTiles} = window.dashboardTest;
      dashboardContext.applyUrl(new URLSearchParams('date=20270901&place=berlin'));
      refreshDateDrivenTiles('date');
      const timeline = Array.from(document.querySelectorAll('#conjunctionTimeline .conjunction-event'));
      const articles = Array.from(document.querySelectorAll('#conjunctionCalculationEvents article'));
      return {
        timeline: timeline.map(event => ({
          pair:event.dataset.pair,
          label:event.querySelector('title').textContent
        })),
        diagrams: articles.map(article => {
          const svg = article.querySelector('.conjunction-calc-diagram > svg');
          const first = svg.querySelector('[data-conjunction-globe="a"] > svg').dataset.body;
          const second = svg.querySelector('[data-conjunction-globe="b"] > svg').dataset.body;
          return {
            pair:first + '-' + second,
            label:article.querySelector('h4').textContent,
            earth:svg.querySelector('[data-conjunction-globe="earth"] > svg').dataset.body,
            localArrows:Array.from(svg.querySelectorAll('[marker-end]')).every(ray => {
              const id = ray.getAttribute('marker-end').slice(5, -1);
              return Boolean(svg.querySelector('marker[id="' + id + '"]'));
            })
          };
        }),
        ids:Array.from(document.querySelectorAll('#conjunctionCalculationEvents svg [id]'), node => node.id)
      };
    });
    assert.equal(multipleConjunctions.timeline.length, 4);
    assert.equal(multipleConjunctions.timeline.filter(event => event.pair === 'mercury-venus').length, 2);
    assert.deepEqual(
      multipleConjunctions.diagrams.map(({pair, label}) => ({pair, label})),
      multipleConjunctions.timeline,
      'Each event must keep its own matching diagram, including repeated pairs'
    );
    assert.ok(multipleConjunctions.diagrams.every(item => item.earth === 'earth' && item.localArrows));
    assert.equal(new Set(multipleConjunctions.ids).size, multipleConjunctions.ids.length);
    await page.locator('[data-calendar-filter="season"]').evaluate(button => button.click());
    await page.locator('#solarDateSlider').evaluate(slider => {
      slider.value = '134';
      slider.dispatchEvent(new Event('input', {bubbles:true}));
    });
    const calendarDate = page.locator('#calendarTimeline [data-calendar-date]').first();
    const nextEvent = page.locator('#calendarNext');
    const equinox = await page.evaluate(() => window.dashboardTest.formatDateStamp(new Date(2027, 2, 20)));
    assert.equal(await calendarDate.textContent(), equinox, 'Calendar list must follow the slider');
    assert.ok((await nextEvent.textContent()).includes(equinox));
    await page.locator('#btnCalendarViewMonth').evaluate(button => button.click());
    const month = await page.evaluate(language => new Date(2027, 2, 1).toLocaleDateString(language, {month:'long',year:'numeric'}), language);
    assert.equal(await page.locator('#calendarMonthTitle').textContent(), month);
    const selectedDay = page.locator('#calendarMonthGrid .is-selected-month-day [data-calendar-day-number]');
    assert.equal(await selectedDay.textContent(), '19');
    await page.locator('#btnSolarNext').evaluate(button => button.click());
    assert.equal(await selectedDay.textContent(), '20');
    assert.equal(await calendarDate.textContent(), equinox, 'Events on the selected day must remain visible');
    await page.locator('#btnSolarNext').evaluate(button => button.click());
    assert.equal(await selectedDay.textContent(), '21');
    assert.notEqual(await calendarDate.textContent(), equinox);
    assert.ok(!(await nextEvent.textContent()).includes(equinox));
    const monthEvents = page.locator('#calendarMonthGrid [data-calendar-month-event]');
    assert.equal(await monthEvents.count(), 0);
    await page.locator('#calendarShowPast').evaluate(checkbox => checkbox.click());
    assert.equal(await monthEvents.count(), 1, 'Show past restores the earlier event in the selected month');
    assert.ok(!(await nextEvent.textContent()).includes(equinox));
    const eclipse = await page.evaluate(() => {
      const {dashboardContext,eclipseVisibilityForLocation,moonNodesController,
        earthMoonController,moonDirection,localizedEclipseCalendarTitle} = window.dashboardTest;
      dashboardContext.applyUrl(new URLSearchParams('date=20280722&place=sydney'));
      const context = dashboardContext.snapshot();
      const visibility = eclipseVisibilityForLocation(context.date, context.location);
      moonNodesController.render(context);
      earthMoonController.renderPhase(context);
      const reference = moonDirection.referenceDate(context.date, context.location);
      const direction = moonDirection.lookDirection(reference, context.location);
      return {
        source:visibility.source,
        moonLabel:document.getElementById('moonLocalPositionLabel').textContent,
        expectedMoonLabel:moonDirection.directionLabel(context.date, context.location),
        moonAltitude:document.getElementById('moonLocalPositionSub').textContent,
        expectedMoonAltitude:direction.altitudeText,
        title:localizedEclipseCalendarTitle(visibility.entry.kind, visibility.entry.type, context.language),
        summary:document.getElementById('moonNodesSummary').textContent
      };
    });
    assert.equal(eclipse.source, 'fallback');
    assert.equal(eclipse.moonLabel, eclipse.expectedMoonLabel);
    assert.equal(eclipse.moonAltitude, eclipse.expectedMoonAltitude);
    assert.ok(eclipse.summary.includes(eclipse.title), 'Missing localized eclipse title: ' + eclipse.title);
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks that the broad copper gradient follows the chart orientation and survives mobile enlargement.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when the modal preserves the three sky backgrounds and the band geometry.
 */
async function checkMobileMilkyWay(browser, url){
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.clock.setFixedTime(new Date('2026-11-05T12:00:00Z'));
    await page.goto(url + '/?topic=all&lang=de&date=20261105&time=0100&place=berlin', {waitUntil:'domcontentloaded'});
    const card = page.locator('[data-help-key="milky_way"]');
    await page.locator('#moonIcon [data-moon-shadow]').waitFor({state:'attached'});
    await card.locator('[data-milky-view="sky"]').evaluate(button => button.click());
    const sky = card.locator('.milky-way-sky-visual');
    const dialog = page.locator('#diagramDetailDialog');
    const openButton = card.locator('.diagram-open');
    await openButton.waitFor({state:'visible',timeout:10000});
    const track = sky.locator('[data-milky-sky-track]');
    const trackPath = await track.getAttribute('d');
    assert.ok(trackPath.startsWith('M'), 'Computed Milky Way path');
    const initialAngle = await sky.evaluate(visual => parseFloat(visual.style.getPropertyValue('--galactic-band-angle')));
    assert.ok(Number.isFinite(initialAngle));
    assert.equal(await sky.locator('[data-milky-sky-track-glow]').getAttribute('d'), trackPath);
    const photo = page.locator('#space-mission-voyager1 .mission-photo-field');
    const photoBackground = await photo.evaluate(field => getComputedStyle(field).backgroundImage);
    assert.match(photoBackground, /linear-gradient\(103deg/);
    const backgrounds = new Set();
    let nightBackground;
    for (const light of ['night', 'twilight', 'day']) {
      const background = await sky.evaluate((visual, light) => {
        visual.dataset.milkySkyLight = light;
        return getComputedStyle(visual).backgroundImage;
      }, light);
      assert.match(background, /linear-gradient\(160deg/, 'The dark sky backdrop stays fixed');
      if (light === 'night') nightBackground = background;
      assert.ok(background.endsWith(nightBackground), 'Every light state retains the rotated gradient');
      assert.equal((background.match(/linear-gradient\(/g) || []).length,2);
      backgrounds.add(background);
      await openButton.evaluate(button => button.click());
      const enlarged = dialog.locator('.milky-way-sky-chart');
      await enlarged.waitFor({state:'visible'});
      assert.equal(await enlarged.evaluate(svg => getComputedStyle(svg).backgroundImage), background, light);
      const clipId = await enlarged.locator('clipPath').getAttribute('id');
      assert.notEqual(clipId, 'milkyWaySkyHorizonClip');
      const glow = enlarged.locator('[data-milky-sky-track-glow]');
      assert.equal(await glow.getAttribute('d'), trackPath);
      assert.equal(await glow.getAttribute('clip-path'), 'url(#' + clipId + ')');
      await dialog.locator('#diagramDetailClose').evaluate(button => button.click());
    }
    assert.equal(backgrounds.size, 3);
    await page.locator('#timeOfDaySlider').evaluate(slider => {
      slider.value = '720';
      slider.dispatchEvent(new Event('input',{bubbles:true}));
    });
    await page.waitForFunction(previous => document.querySelector('[data-milky-sky-track]').getAttribute('d') !== previous, trackPath);
    const laterAngle = await sky.evaluate(visual => parseFloat(visual.style.getPropertyValue('--galactic-band-angle')));
    assert.ok(Math.abs(laterAngle - initialAngle) > 10, 'The gradient updates with the sky chart');
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks the November 2026 Mars–Jupiter entry and the day-based summary cutoff.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when both cards show the event on the correct dates.
 */
async function checkMarsJupiterDates(browser, url){
  const page = await browser.newPage({timezoneId:'America/Los_Angeles'});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.clock.setFixedTime(new Date('2026-11-16T12:00:00Z'));
    await page.goto(url + '/?topic=all&lang=de&date=20261116&place=berlin', {waitUntil:'domcontentloaded'});
    const marker = page.locator('#conjunctionTimeline [data-pair="mars-jupiter"]');
    const minimum = await marker.getAttribute('data-date');
    assert.ok(new Date(minimum) < new Date('2026-11-16T12:00:00Z'));
    assert.match(await marker.locator('title').textContent(), /16\.11\.2026/);
    const summary = page.locator('#conjunctionSummary');
    assert.match(await summary.textContent(), /Enge Begegnung am gewählten Tag: 16\.11\.2026 · Mars - Jupiter/);

    const calendar = page.locator('#skyCalendarCard');
    const list = calendar.locator('#calendarTimeline');
    const entry = list.locator('.calendar-item').filter({hasText:'Konjunktion Mars-Jupiter'});
    assert.equal(await entry.count(), 0);
    await calendar.locator('#calendarShowPast').evaluate(checkbox => checkbox.click());
    assert.ok(await entry.isVisible(), 'The recent entry must be in the collapsed list');
    assert.equal(await entry.locator('[data-calendar-date]').textContent(), '15.11.2026');
    assert.equal(await list.locator('.calendar-item').count(), 4);
    await calendar.locator('[data-calendar-filter="planet"]').evaluate(button => button.click());
    assert.ok(await entry.isVisible(), 'The entry must also stay visible under the planet filter');

    await page.locator('#btnSolarNext').evaluate(button => button.click());
    assert.match(await summary.textContent(), /Keine bevorstehende enge Begegnung/);
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks readable, collision-free conjunction labels before and after a mobile resize.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when the timeline fits both phone widths.
 */
async function checkMobileConjunctionLabels(browser, url){
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?topic=all&lang=de&date=20270901&place=berlin', {waitUntil:'domcontentloaded'});
    const timeline = page.locator('#conjunctionTimeline > svg');
    for (const width of [390, 320]) {
      await page.setViewportSize({width,height:844});
      await page.waitForFunction(() => {
        const svg = document.querySelector('#conjunctionTimeline > svg');
        return svg && svg.viewBox.baseVal.width === svg.parentElement.clientWidth;
      });
      const layout = await timeline.evaluate(svg => {
        const bounds = svg.getBoundingClientRect();
        const labels = Array.from(svg.querySelectorAll('.conjunction-timeline-label'), label => {
          const rect = label.getBoundingClientRect();
          const font = parseFloat(getComputedStyle(label).fontSize) * label.getScreenCTM().a;
          return {left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom,font};
        });
        return {left:bounds.left,right:bounds.right,labels};
      });
      assert.equal(layout.labels.length, 7, 'Four events and three dates');
      for (const [index, label] of layout.labels.entries()) {
        assert.ok(label.font >= 12.7, 'Timeline labels must stay readable at ' + width + 'px');
        assert.ok(label.left >= layout.left && label.right <= layout.right, 'Labels must stay inside the timeline');
        for (const other of layout.labels.slice(index + 1)) {
          assert.ok(label.right <= other.left || other.right <= label.left ||
            label.bottom <= other.top || other.bottom <= label.top, 'Timeline labels must not overlap');
        }
      }
    }
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Verifies the horizon calculation tab against its visible planetary positions and controls.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when the sketches and formulas follow the observation context.
 */
async function checkHorizonCalculation(browser, url){
  const page = await browser.newPage({viewport:{width:320,height:844},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.clock.setFixedTime(new Date('2026-11-05T12:00:00Z'));
    await page.goto(url + '/?topic=all&lang=de&date=20261105&place=berlin', {waitUntil:'domcontentloaded'});
    const overview = page.locator('#horizonOverviewTab');
    const panel = page.locator('#horizonCalculationPanel');
    const selectionArtwork = page.locator('#horizonSelectionArtwork > svg.body-visual');
    const markers = page.locator('#planetHorizonPlot .horizon-marker');
    await selectionArtwork.waitFor({state:'attached'});
    assert.deepEqual(await page.locator('#horizonPlanetList button').evaluateAll(buttons =>
      buttons.map(button => button.querySelector('svg.body-visual')?.dataset.body)
    ), ['mercury','venus','mars','jupiter','saturn','uranus','neptune']);
    assert.equal(await selectionArtwork.getAttribute('data-body'),'jupiter');
    assert.equal(await markers.locator('circle').count(),7);
    assert.equal(await markers.locator('svg').count(),0);
    await overview.press('ArrowRight');
    assert.equal(await page.locator('#horizonCalculationTab').getAttribute('aria-selected'), 'true');
    assert.ok(await panel.isVisible());
    assert.ok(await page.locator('#planetHorizonPlot').isHidden());
    const bodies = panel.locator('.horizon-calculation-body');
    assert.deepEqual(await bodies.locator('h3').allTextContents(), ['Jupiter', 'Sonne']);
    const jupiterPosition = (await page.locator('[data-horizon-planet="jupiter"] [data-horizon-position]').textContent()).split(' · ')[0];
    assert.equal(await bodies.first().locator('figcaption').textContent(), 'Höhe ' + jupiterPosition);
    for (const body of await bodies.all()) {
      const formula = await body.locator('[data-horizon-calculation-formula]').textContent();
      const values = Array.from(formula.matchAll(/(-?\d+(?:,\d+)?)°/g), match => Number(match[1].replace(',', '.')));
      assert.equal(values.length, 6);
      const [latitude, declination, , , hourAngle, altitude] = values;
      const radians = Math.PI / 180;
      const expected = Math.asin(Math.sin(latitude * radians) * Math.sin(declination * radians) +
        Math.cos(latitude * radians) * Math.cos(declination * radians) * Math.cos(hourAngle * radians)) / radians;
      assert.ok(Math.abs(altitude - expected) <= 0.051, 'The substituted formula must match the displayed altitude');
      const y = Number(await body.locator('[data-horizon-calculation-marker]').getAttribute('cy'));
      assert.equal(y < 74, altitude > 0, 'The sketch must show the correct side of the horizon');
    }
    assert.ok(await panel.evaluate(node => node.scrollWidth <= node.clientWidth + 1), 'No formula overflows at 320px');

    await page.locator('[data-horizon-planet="mars"]').evaluate(button => button.click());
    assert.deepEqual(await bodies.locator('h3').allTextContents(), ['Mars', 'Sonne']);
    assert.equal(await selectionArtwork.getAttribute('data-body'),'mars');
    const before = await bodies.last().locator('figcaption').textContent();
    await page.locator('#horizonTimeOffset').evaluate(slider => {
      slider.value = '8';
      slider.dispatchEvent(new Event('input', {bubbles:true}));
    });
    assert.notEqual(await bodies.last().locator('figcaption').textContent(), before);
    const observation = await page.locator('#horizonContext').textContent();
    const formulaBefore = await bodies.first().locator('[data-horizon-calculation-formula]').textContent();
    await page.locator('#locationSelector').evaluate(select => {
      select.value = 'sydney';
      select.dispatchEvent(new Event('change', {bubbles:true}));
    });
    assert.match(await page.locator('#horizonContext').textContent(), /Sydney/);
    assert.notEqual(await bodies.first().locator('[data-horizon-calculation-formula]').textContent(), formulaBefore);
    assert.notEqual(await page.locator('#horizonContext').textContent(), observation);
    const hourBefore = await bodies.last().locator('[data-horizon-calculation-hour]').textContent();
    await page.locator('#btnSolarNextMobile').evaluate(button => button.click());
    assert.notEqual(await bodies.last().locator('[data-horizon-calculation-hour]').textContent(), hourBefore);
    await page.locator('#horizonCalculationTab').press('Home');
    assert.ok(await page.locator('#planetHorizonPlot').isVisible());
    assert.ok(await panel.isHidden());
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks the linked retrograde geometry, station markers and day-to-day formula at phone width.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when both charts and the formula stay synchronized.
 */
async function checkRetrogradeCalculation(browser, url){
  const page = await browser.newPage({viewport:{width:320,height:844},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?topic=all&lang=de&date=20261117&place=berlin', {waitUntil:'domcontentloaded'});
    await page.locator('#moonIcon [data-moon-shadow]').waitFor({state:'attached'});
    await page.locator('#retrogradeOverviewTab').press('ArrowRight');
    const panel = page.locator('#retrogradeCalculation');
    assert.ok(await panel.isVisible());
    assert.equal(await panel.locator('#retrogradeBody').inputValue(), 'mars');
    assert.equal(await panel.locator('select').count(), 1, 'Only the planet is selectable');
    const geometry = panel.locator('#retrogradeGeometry');
    assert.equal(await geometry.count(), 1, 'Both sight lines must share one SVG');
    const rays = geometry.locator('[data-retro-ray]');
    assert.equal(await rays.count(), 2);
    const rayStyles = await rays.evaluateAll(lines => lines.map(line => {
      const style = getComputedStyle(line);
      return {stroke:style.stroke, dash:style.strokeDasharray};
    }));
    assert.notEqual(rayStyles[0].stroke, rayStyles[1].stroke);
    assert.equal(rayStyles[0].dash, 'none');
    assert.notEqual(rayStyles[1].dash, 'none');
    const plot = panel.locator('#retrogradeLongitudePlot');
    assert.equal(await plot.locator('[data-retro-stations] circle').count(), 2);
    assert.deepEqual(await plot.locator('[data-retro-stations] text').allTextContents(), ['1', '2']);
    assert.match(await panel.locator('#retrogradeStationStart').textContent(), /Beginn der Rückläufigkeit/);
    assert.match(await panel.locator('#retrogradeStationEnd').textContent(), /Ende der Rückläufigkeit/);
    assert.match(await panel.locator('#retrogradePlotStart').textContent(), /°$/);
    const directions = await plot.locator('.retro-plot-arrow').evaluateAll(arrows => arrows.map(arrow =>
      Math.sign(Math.cos(arrow.transform.baseVal.getItem(1).angle * Math.PI / 180))));
    assert.deepEqual(directions, [1, -1, 1]);
    const values = panel.locator('#retrogradeFormulaValues');
    for (const [phase, sign] of [['before',1], ['during',-1], ['after',1]]) {
      await panel.locator('[data-retro-jump="' + phase + '"]').evaluate(button => button.click());
      const formula = await values.textContent();
      const [next, current, motion] = Array.from(formula.matchAll(/(-?\d+,\d+)°/g), match => Number(match[1].replace(',', '.')));
      assert.equal(Math.sign(motion), sign, phase);
      assert.match(formula, /\/ 10 d/);
      assert.ok(Math.abs((next - current) / 10 - motion) < 0.0002);
      assert.doesNotMatch(formula, /wrap/);
      assert.ok(await panel.locator('#retrogradeLongitudeNote').isHidden());
      assert.equal(await plot.getAttribute('data-retro-active'), phase);
      assert.equal(await panel.locator('[data-retro-jump="' + phase + '"]').getAttribute('aria-pressed'), 'true');
      const widths = await plot.locator('.retro-plot-curve').evaluateAll(paths =>
        paths.map(path => parseFloat(getComputedStyle(path).strokeWidth)));
      assert.equal(widths.filter(width => width > 4).length, 1);
      const active = plot.locator('[data-retro-section="' + phase + '"] .retro-plot-curve');
      assert.ok(await active.evaluate(path => parseFloat(getComputedStyle(path).strokeWidth) > 4));
      const plotDates = await plot.locator('[data-retro-time-markers] title').allTextContents();
      assert.deepEqual(await panel.locator('[data-retro-date]').allTextContents(), plotDates);
      const instants = plotDates.map(label => {
        const [day, month, year] = label.split('.').map(Number);
        return Date.UTC(year, month - 1, day);
      });
      assert.equal((instants[1] - instants[0]) / 86400000, 10);
      assert.equal(await panel.locator('#retrogradeDay').getAttribute('aria-valuetext'), plotDates.join(' → '));
      const rayAngles = await rays.evaluateAll(lines => lines.map(ray => {
        const x = Number(ray.getAttribute('x2')) - Number(ray.getAttribute('x1'));
        const y = Number(ray.getAttribute('y1')) - Number(ray.getAttribute('y2'));
        return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
      }));
      assert.ok(Math.abs(rayAngles[0] - current) < 0.0001);
      assert.ok(Math.abs(rayAngles[1] - ((next % 360 + 360) % 360)) < 0.0001);
    }
    const oldFormula = await values.textContent();
    await panel.locator('#retrogradeDay').press('ArrowLeft');
    assert.notEqual(await values.textContent(), oldFormula);
    assert.match(await values.textContent(), /\/ 10 d/);
    await panel.locator('#retrogradeBody').selectOption('venus');
    assert.match(await panel.locator('#retrogradeGeometryLegend').textContent(), /Venus/);
    assert.ok(await panel.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
    await page.locator('#retrogradeCalculationTab').press('Home');
    assert.ok(await page.locator('#retrogradePanel').isVisible());

    await page.goto(url + '/?topic=all&lang=de&date=20260301&place=berlin', {waitUntil:'domcontentloaded'});
    await page.locator('#moonIcon [data-moon-shadow]').waitFor({state:'attached'});
    await page.locator('#retrogradeCalculationTab').evaluate(button => button.click());
    const longitudeNote = panel.locator('#retrogradeLongitudeNote');
    for (const [planet, index, turns] of [['mercury',70,1], ['saturn',68,-1]]) {
      await panel.locator('#retrogradeBody').selectOption(planet);
      const slider = panel.locator('#retrogradeDay');
      await slider.evaluate((input, index) => {
        input.value = String(index);
        input.dispatchEvent(new Event('input', {bubbles:true}));
      }, index);
      const formula = await values.textContent();
      const [next, current, motion] = Array.from(formula.matchAll(/(-?\d+,\d+)°/g), match => Number(match[1].replace(',', '.')));
      assert.equal(Math.sign(motion), turns);
      assert.ok(Math.abs((next - current) / 10 - motion) < 0.0002);
      assert.ok(await longitudeNote.isVisible());
      const note = await longitudeNote.textContent();
      const [ordinary, continuous] = Array.from(note.matchAll(/(-?\d+,\d+)°/g), match => Number(match[1].replace(',', '.')));
      assert.ok(Math.abs(continuous - ordinary - 360 * turns) < 0.0001);
      assert.equal(continuous, next);
      await panel.locator('[data-retro-jump="before"]').evaluate(button => button.click());
      assert.ok(await longitudeNote.isHidden());
    }
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks OG metadata, the generated JPEG and the editable SVG in an initialized dashboard.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when previews load and SVG labels stay within their canvas.
 */
async function checkOgPreview(browser, url){
  const page = await browser.newPage({viewport:{width:1280,height:800}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?lang=de', {waitUntil:'domcontentloaded'});
    await page.locator('#knowledgeNext').waitFor({state:'attached'});
    assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute('content'), '1200');
    assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute('content'), '630');
    assert.match(await page.locator('meta[property="og:image:alt"]').getAttribute('content'), /Goldene Sonne/);
    const dimensions = await page.evaluate(async () => {
      const preview = new Image();
      preview.src = '/image_og.jpg';
      await preview.decode();
      return {width:preview.naturalWidth, height:preview.naturalHeight};
    });
    assert.deepEqual(dimensions, {width:1200,height:630});
    await page.goto(url + '/assets/images/planetenuhr-og.svg', {waitUntil:'load'});
    const labels = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.querySelectorAll('text')].map(label => {
        const box = label.getBBox();
        return {text:label.textContent, fits:box.width > 0 && box.x >= 40 && box.x + box.width < 600 && box.y > 50 && box.y + box.height < 580};
      });
    });
    assert.equal(labels.length, 11);
    assert.ok(labels.every(label => label.fits), JSON.stringify(labels));
    assert.deepEqual(errors, [], 'OG/dashboard initialization errors');
  } finally {
    await page.close();
  }
}

/** Checks material and extreme-object diagrams and Voyager artwork in the knowledge rotation.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when every entry renders with readable diagram labels and sources.
 */
async function checkKnowledgeDiagrams(browser, url){
  const page = await browser.newPage({viewport:{width:320,height:844},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    for (const language of ['de', 'en', 'fr']) {
      await page.goto(url + '/?topic=all&lang=' + language, {waitUntil:'domcontentloaded'});
      const card = page.locator('[data-help-key="sky_knowledge"]');
      await card.locator('svg.knowledge-drawing').waitFor({state:'visible'});
      const previous = card.locator('#knowledgePrevious');
      const next = card.locator('#knowledgeNext');
      assert.equal(await previous.isDisabled(), false, language);
      const configuredIds = await page.evaluate(() => window.PLANETENUHR_MNEMONICS.entries.map(entry => entry.id));
      const firstId = await card.getAttribute('data-knowledge-id');
      assert.equal(firstId, configuredIds[0], language);
      await previous.click();
      assert.equal(await card.getAttribute('data-knowledge-id'), configuredIds[configuredIds.length - 1], language);
      await next.click();
      assert.equal(await card.getAttribute('data-knowledge-id'), firstId, language);
      await next.click();
      assert.equal(await card.getAttribute('data-knowledge-id'), configuredIds[1], language);
      const previousBox = await previous.boundingBox();
      const nextBox = await next.boundingBox();
      const metaBox = await card.locator('.knowledge-meta').boundingBox();
      const cardBox = await card.boundingBox();
      assert.ok(previousBox.height >= 44 && nextBox.height >= 44, language);
      assert.equal(previousBox.y, nextBox.y, language);
      assert.ok(previousBox.y >= metaBox.y + metaBox.height, language);
      assert.ok(previousBox.x >= cardBox.x && nextBox.x + nextBox.width <= cardBox.x + cardBox.width, language);
      await previous.click();
      assert.equal(await card.getAttribute('data-knowledge-id'), firstId, language);
      assert.equal(await previous.isDisabled(), false, language);
      const shown = await card.evaluate(node => {
        const entries = window.PLANETENUHR_MNEMONICS.entries;
        const labels = window.PLANETENUHR_TRANSLATIONS[document.documentElement.lang];
        const additionalDiagrams = ["hypervelocity-stars","binary-stars","stellar-mass-transfer","novae","exoplanet-detection","habitable-zone","tides","moon-tidal-locking","star-formation","planetary-nebulae","star-clusters","auroras","planetary-rings","solar-eclipses"];
        const diagramEntries = new Map(entries.filter(entry => ['extreme', 'material'].includes(entry.kind) || additionalDiagrams.includes(entry.id)).map(entry => [entry.id, entry]));
        const rendered = [];
        const seenIds = [];
        let voyagerArtwork = [];
        const next = node.querySelector('#knowledgeNext');
        for (let index = 0; index < entries.length; index++) {
          const {knowledgeId} = node.dataset;
          seenIds.push(knowledgeId);
          if (knowledgeId === 'voyager-heliopause') {
            voyagerArtwork = [...node.querySelectorAll('.knowledge-drawing .spacecraft-artwork use')]
              .map(symbol => symbol.getAttribute('href'));
          }
          if (diagramEntries.has(knowledgeId)) {
            const entry = diagramEntries.get(knowledgeId);
            const subtitle = node.querySelector('[data-knowledge-subtitle]');
            const closing = node.querySelector('[data-knowledge-closing]');
            const plot = node.querySelector('.knowledge-drawing');
            const bounds = plot.viewBox.baseVal;
            const fits = Array.from(plot.querySelectorAll('text')).every(label => {
              const box = label.getBBox();
              return box.x >= 0 && box.x + box.width <= bounds.width && box.y >= 0 && box.y + box.height <= bounds.height;
            });
            rendered.push({
              id:knowledgeId,
              category:node.querySelector('#knowledgeCategory').textContent === labels['knowledge_kind_' + entry.kind],
              caption:Boolean(node.querySelector('figcaption').textContent),
              sources:node.querySelectorAll('.knowledge-sources a').length === entry.sources.length,
              portrait:bounds.height > bounds.width,
              subtitle:!subtitle.hidden,
              closing:!closing.hidden,
              fits
            });
          }
          next.click();
        }
        return {rendered,voyagerArtwork,seenIds};
      });
      assert.deepEqual(shown.seenIds, configuredIds, language + ' fixed configuration order');
      assert.equal(await card.getAttribute('data-knowledge-id'), firstId, language + ' wraps after a full cycle');
      assert.deepEqual(shown.rendered.map(entry => entry.id).sort(), ["auroras","binary-stars","black-holes","blazars","compact-binaries","cosmic-carbon","cosmic-iron","cosmic-wood","exoplanet-detection","gravitational-waves","habitable-zone","hypervelocity-stars","magnetars","moon-tidal-locking","neutron-stars-pulsars","novae","planetary-nebulae","planetary-rings","quasars","solar-eclipses","star-clusters","star-formation","stellar-mass-transfer","supernovae","tides"]);
      for (const entry of shown.rendered) {
        assert.ok(entry.category && entry.caption && entry.sources && entry.fits, language + ' ' + entry.id);
        assert.equal(entry.subtitle, entry.id.startsWith('cosmic-'));
        assert.equal(entry.closing, entry.id === 'cosmic-wood');
        assert.equal(entry.portrait, entry.id === 'cosmic-wood');
      }
      assert.equal(shown.voyagerArtwork.length,2,language);
      assert.ok(shown.voyagerArtwork.every(href => href.startsWith('assets/images/spacecraft.svg?') && href.endsWith('#voyager')), language);
      assert.equal(await previous.isDisabled(), false, language);
    }
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks linked life/search and cosmology entries, optional factors and diagrams across languages and viewports.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when rotation, links, focus and mobile/desktop geometry pass without page errors.
 */
async function checkLifeKnowledge(browser, url){
  const page = await browser.newPage({viewport:{width:320,height:900}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    for (const language of ['de','en','fr']) {
      for (const width of [320,1280]) {
        await page.setViewportSize({width,height:900});
        await page.goto(url + '/?topic=all&lang=' + language, {waitUntil:'domcontentloaded'});
        const card = page.locator('[data-help-key="sky_knowledge"]');
        try {
          await card.locator('svg.knowledge-drawing').waitFor({state:'visible'});
        } catch (error) {
          error.message += '\nLife/search initialization: ' + language + '/' + width + '; page errors: ' + JSON.stringify(errors);
          throw error;
        }
        const results = await card.evaluate((node, language) => {
          const entries = window.PLANETENUHR_MNEMONICS.entries;
          const labels = window.PLANETENUHR_TRANSLATIONS[language];
          const seen = [];
          const life = [];
          for (let index = 0; index < entries.length; index += 1) {
            const id = node.dataset.knowledgeId;
            seen.push(id);
            const entry = entries.find(item => item.id === id);
            if (['life','cosmology','physics'].includes(entry.kind)) {
              const plot = node.querySelector('.knowledge-drawing');
              const viewBox = plot.viewBox.baseVal;
              const textFits = [...plot.querySelectorAll('text')].every(label => {
                const bounds = label.getBBox();
                return bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= viewBox.width
                  && bounds.y + bounds.height <= viewBox.height;
              });
              life.push({id,textFits, category:node.querySelector('#knowledgeCategory').textContent,
                expectedCategory:labels['knowledge_kind_' + entry.kind], note:!node.querySelector('[data-knowledge-note]').hidden,
                facts:node.querySelectorAll('[data-knowledge-facts] dt').length,
                related:[...node.querySelectorAll('[data-knowledge-target]')].map(button => button.dataset.knowledgeTarget),
                sources:[...node.querySelectorAll('.knowledge-sources a')].map(link => link.href),
                articleFits:node.scrollWidth <= node.clientWidth + 1});
            }
            node.querySelector('#knowledgeNext').click();
          }
          return {seen,life};
        }, language);
        assert.equal(new Set(results.seen).size,results.seen.length,language + '/' + width + ' complete cycle');
        assert.equal(results.life.length,16);
        for (const item of results.life) {
          assert.ok(item.textFits,language + '/' + width + '/' + item.id + ' labels fit');
          assert.ok(item.articleFits,item.id + ' no horizontal overflow');
          assert.ok(item.note,item.id + ' visible context');
          assert.equal(item.category,item.expectedCategory);
          assert.ok(item.related.length >= 2 && item.sources.length > 0);
          let expectedFacts = 0;
          if (item.id === 'drake-equation') expectedFacts = 7;
          assert.equal(item.facts,expectedFacts,item.id + ' optional factors cleared');
        }
        await card.evaluate(node => {
          const count = window.PLANETENUHR_MNEMONICS.entries.length;
          for (let index = 0; index < count && node.dataset.knowledgeId !== 'fermi-paradox'; index += 1) {
            node.querySelector('#knowledgeNext').click();
          }
        });
        const relatedButton = card.locator('[data-knowledge-target="drake-equation"]');
        await relatedButton.click();
        assert.equal(await card.getAttribute('data-knowledge-id'),'drake-equation');
        assert.equal(await card.locator('[data-knowledge-facts] dt').count(),7);
        assert.ok(await card.locator('[data-knowledge-title]').evaluate(node => document.activeElement === node), 'New article takes focus');
        const idBeforeInvalid = await card.getAttribute('data-knowledge-id');
        await card.locator('[data-knowledge-target]').first().evaluate(button => {
          button.dataset.knowledgeTarget = 'not-an-entry';
          button.click();
        });
        assert.equal(await card.getAttribute('data-knowledge-id'),idBeforeInvalid,'Unknown ids do not change selection');
        await card.locator('#knowledgeNext').click();
        if (process.env.PLANETENUHR_TEST_SCREENSHOTS && language === 'de') {
          const directory = process.env.PLANETENUHR_TEST_SCREENSHOTS;
          fs.mkdirSync(directory,{recursive:true});
          for (const id of ['gravitational-constant','weight-on-worlds']) {
            await card.evaluate((node,id) => {
              const count = window.PLANETENUHR_MNEMONICS.entries.length;
              // The fixed circular order reaches every target within one full cycle.
              for (let index = 0; index < 2 * count && node.dataset.knowledgeId !== id; index += 1) node.querySelector('#knowledgeNext').click();
            },id);
            assert.equal(await card.getAttribute('data-knowledge-id'),id,'Screenshot captures the requested knowledge entry');
            await card.screenshot({path:path.join(directory,'knowledge-' + id + '-' + width + '-' + browser.browserType().name() + '.png')});
          }
        }
      }
    }
    assert.deepEqual(errors,[],'Life/search entries initialize and navigate without browser errors');
  } finally {
    await page.close();
  }
}

/** Checks related reading for all knowledge entries and compact link styling on touch and desktop surfaces.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when translated targets, keyboard activation, focus and spacing pass without page errors.
 */
async function checkKnowledgeReadingLinks(browser, url){
  for (const mobile of [true,false]) {
    let width = 1280;
    if (mobile) width = 320;
    const page = await browser.newPage({viewport:{width,height:900},isMobile:mobile,hasTouch:mobile});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => serveDashboard(route,url));
    try {
      for (const language of ['de','en','fr']) {
        await page.goto(url + '/?topic=all&lang=' + language,{waitUntil:'domcontentloaded'});
        const card = page.locator('[data-help-key="sky_knowledge"]');
        await card.locator('[data-knowledge-target]').first().waitFor({state:'visible'});
        const results = await card.evaluate((node,language) => {
          const entries = window.PLANETENUHR_MNEMONICS.entries;
          const records = [];
          for (let index = 0; index < entries.length; index += 1) {
            const entry = entries.find(item => item.id === node.dataset.knowledgeId);
            const links = [...node.querySelectorAll('[data-knowledge-target]')];
            const boxes = links.map(link => link.getBoundingClientRect());
            records.push({id:entry.id,
              translated:links.every((link,index) => link.dataset.knowledgeTarget === entry.related[index]
                && link.textContent === entries.find(item => item.id === entry.related[index]).texts[language].title),
              count:links.length,
              plain:links.every(link => {
                const style = getComputedStyle(link);
                return parseFloat(style.borderTopWidth) === 0 && parseFloat(style.borderBottomWidth) === 0
                  && style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.textDecorationLine.includes('underline')
                  && parseFloat(style.marginTop) === 0 && parseFloat(style.marginBottom) === 0;
              }),
              fits:boxes.every(box => box.width > 0 && box.height >= 24 && box.left >= 0 && box.right <= innerWidth),
              compact:boxes.every((box,index) => index === 0 || Math.abs(box.top - boxes[index-1].bottom - 2) <= 1),
              noOverflow:node.scrollWidth <= node.clientWidth + 1});
            node.querySelector('#knowledgeNext').click();
          }
          return records;
        },language);
        assert.equal(new Set(results.map(item => item.id)).size,results.length);
        for (const item of results) {
          assert.ok(item.count >= 2 && item.count <= 3,item.id + ' curated reading links');
          assert.ok(item.translated,language + '/' + item.id + ' correct localized targets');
          assert.ok(item.plain,item.id + ' no button frame or external spacing');
          assert.ok(item.fits && item.compact && item.noOverflow,language + '/' + width + '/' + item.id + ' compact readable links');
        }
        await card.evaluate(node => {
          const count = window.PLANETENUHR_MNEMONICS.entries.length;
          for (let index = 0; index < count && node.dataset.knowledgeId !== 'stellar-temperature'; index += 1) node.querySelector('#knowledgeNext').click();
        });
        const target = card.locator('[data-knowledge-target="spectral-classes"]');
        await target.focus();
        await target.press('Enter');
        assert.equal(await card.getAttribute('data-knowledge-id'),'spectral-classes');
        assert.ok(await card.locator('[data-knowledge-title]').evaluate(node => document.activeElement === node),'Related article retains keyboard focus');
        const noteBefore = await card.getAttribute('data-knowledge-id');
        await card.locator('[data-knowledge-target]').first().evaluate(button => {
          button.dataset.knowledgeTarget = 'invalid-reading-target';
          button.click();
        });
        assert.equal(await card.getAttribute('data-knowledge-id'),noteBefore,'Unknown related id leaves selection intact');
        await card.locator('#knowledgeNext').click();
        if (process.env.PLANETENUHR_TEST_SCREENSHOTS && language === 'de') {
          const directory = process.env.PLANETENUHR_TEST_SCREENSHOTS;
          fs.mkdirSync(directory,{recursive:true});
          await card.screenshot({path:path.join(directory,'knowledge-reading-' + width + '-' + browser.browserType().name() + '.png')});
        }
      }
      assert.deepEqual(errors,[],'Related knowledge navigation has no browser errors');
    } finally {
      await page.close();
    }
  }
}

/** Checks the illustrated cosmic history, shared planet assets and enlarged SVG snapshots.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when all translated stages fit and SVG references survive enlargement.
 */
async function checkCosmicHistoryIllustration(browser, url){
  const page = await browser.newPage({viewport:{width:320,height:900}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route,url));
  try {
    for (const language of ['de','en','fr']) {
      for (const width of [320,1280]) {
        await page.setViewportSize({width,height:900});
        await page.goto(url + '/?topic=all&lang=' + language,{waitUntil:'domcontentloaded'});
        const card = page.locator('[data-help-key="sky_knowledge"]');
        await card.locator('.knowledge-drawing').waitFor({state:'visible'});
        await card.evaluate(node => {
          const count = window.PLANETENUHR_MNEMONICS.entries.length;
          for (let index = 0; index < 2 * count && node.dataset.knowledgeId !== 'cosmic-history'; index += 1) node.querySelector('#knowledgeNext').click();
        });
        assert.equal(await card.getAttribute('data-knowledge-id'),'cosmic-history');
        const svg = card.locator('.knowledge-drawing-history');
        const geometry = await svg.evaluate(svg => {
          const bounds = svg.getBoundingClientRect();
          const stages = [...svg.querySelectorAll('[data-history-stage]')];
          const labels = [...svg.querySelectorAll('[data-history-title], [data-history-time]')].filter(node => node.textContent.trim());
          const boxes = labels.map(node => node.getBoundingClientRect());
          const references = [...svg.querySelectorAll('use[href^="#"]')].every(node => {
            const id = node.getAttribute('href').slice(1);
            return [...svg.querySelectorAll('[id]')].some(element => element.id === id) || Boolean(document.getElementById(id));
          });
          return {stages:stages.map(stage => stage.dataset.historyStage),
            vertical:stages.every((stage,index) => index === 0 || stage.getBoundingClientRect().top > stages[index-1].getBoundingClientRect().top),
            labelsFit:boxes.every(box => box.left >= bounds.left - 1 && box.right <= bounds.right + 1 && box.top >= bounds.top - 1 && box.bottom <= bounds.bottom + 1),
            labelsApart:boxes.every((box,index) => boxes.slice(index+1).every(other => box.right <= other.left || other.right <= box.left || box.bottom <= other.top || other.bottom <= box.top)),
            planets:[...svg.querySelectorAll('[data-history-body]')].every(node => node.firstElementChild.childElementCount > 0),
            refs:references, portrait:svg.viewBox.baseVal.height > svg.viewBox.baseVal.width,
            noOverflow:svg.closest('.knowledge-card').scrollWidth <= svg.closest('.knowledge-card').clientWidth + 1};
        });
        assert.deepEqual(geometry.stages,['hot','gas','stars','galaxies','solar-system','today']);
        assert.ok(geometry.vertical && geometry.portrait,language + '/' + width + ' vertical history');
        assert.ok(geometry.labelsFit && geometry.labelsApart,language + '/' + width + ' readable labels');
        assert.ok(geometry.planets && geometry.refs && geometry.noOverflow,language + '/' + width + ' valid artwork and layout');
        if (process.env.PLANETENUHR_TEST_SCREENSHOTS && language === 'de') {
          const directory = process.env.PLANETENUHR_TEST_SCREENSHOTS;
          fs.mkdirSync(directory,{recursive:true});
          await svg.screenshot({path:path.join(directory,'illustrated-history-' + width + '-' + browser.browserType().name() + '.png')});
        }
        if (width === 320) {
          const open = card.locator('.diagram-open');
          await open.click();
          const dialog = page.locator('#diagramDetailDialog');
          const enlarged = dialog.locator('.knowledge-drawing-history');
          await enlarged.waitFor({state:'visible'});
          assert.equal(await enlarged.locator('[data-history-stage]').count(),6);
          assert.ok(await enlarged.evaluate(svg => [...svg.querySelectorAll('use[href^="#"]')].every(node => {
            const id = node.getAttribute('href').slice(1);
            return [...svg.querySelectorAll('[id]')].some(element => element.id === id) || Boolean(document.getElementById(id));
          })),'Enlarged snapshot retains symbol and paint references');
          await dialog.press('Escape');
        }
      }
    }
    assert.deepEqual(errors,[],'Illustrated history initializes without browser errors');
  } finally {
    await page.close();
  }
}

/** Checks Mercury's observing window and separate elongation in the calendar and daily card.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @param {object} windowCase German labels, dates and month coverage expected for the apparition.
 * @returns {Promise<void>} Resolves when both boundary days and the elongation are verified.
 */
async function checkMercuryObservingWindow(browser, url, windowCase){
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    const {period, peak, rangeLabel, firstDate, peakDate, lastDate, nextDate, firstMonthDays, lastMonthDays} = windowCase;
    const firstLabelDay = String(Number(firstDate.slice(-2)));
    const calendar = page.locator('#skyCalendarCard');
    const monthGrid = calendar.locator('#calendarMonthGrid');
    const activeCell = calendar.locator('.calendar-month-cell.is-selected-month-day');
    const daily = page.locator('#dailyHighlightsList');
    const dates = [
      {date:firstDate, labelDay:firstLabelDay, markedDays:firstMonthDays, start:1, end:0, edge:'.is-range-start'},
      {date:peakDate, edge:':not(.is-range-start, .is-range-end)'},
      {date:lastDate, labelDay:'1', markedDays:lastMonthDays, start:0, end:1, edge:'.is-range-end'}
    ];
    for (const {date, labelDay, markedDays, start, end, edge} of dates) {
      if (date === lastDate) {
        await page.setViewportSize({width:390, height:844});
      }
      await page.goto(url + '/?topic=all&lang=de&date=' + date + '&place=berlin', {waitUntil:'domcontentloaded'});
      const hint = daily.locator('li').filter({hasText:period});
      assert.match(await hint.locator('[data-daily-when]').textContent(), /Beobachtungszeitraum/);
      assert.ok((await hint.locator('[data-daily-detail]').textContent()).includes(rangeLabel));
      await calendar.locator('[data-calendar-filter="planet"]').evaluate(button => button.click());
      await calendar.locator('#btnCalendarViewMonth').evaluate(button => button.click());
      const entry = monthGrid.locator('[data-calendar-month-event]').filter({hasText:period});
      assert.equal(await entry.count(), 1);
      assert.ok((await entry.getAttribute('aria-label')).includes(rangeLabel));
      if (labelDay) {
        assert.equal(await entry.locator('..').locator('..').locator('[data-calendar-day-number]').textContent(), labelDay);
        assert.equal(await monthGrid.locator('[data-calendar-month-range]').count(), markedDays);
        assert.equal(await monthGrid.locator('.is-range-start').count(), start);
        assert.equal(await monthGrid.locator('.is-range-end').count(), end);
      }
      const activeMarker = activeCell.locator('[data-calendar-month-range]' + edge);
      assert.equal(await activeMarker.count(), 1);
      const markerBounds = await activeMarker.boundingBox();
      const cellBounds = await activeCell.boundingBox();
      assert.ok(markerBounds.width > 0 && markerBounds.width < cellBounds.width && markerBounds.height === 5);
      if (date === peakDate) {
        assert.equal(await activeCell.locator('[data-calendar-month-event]').filter({hasText:peak}).count(), 1);
        assert.equal(await daily.locator('li').filter({hasText:peak}).count(), 1);
      }
      if (date === lastDate) {
        await entry.evaluate(button => button.click());
        assert.equal(await calendar.locator('[data-calendar-detail-date]').textContent(), rangeLabel);
        const downloaded = page.waitForEvent('download');
        await calendar.locator('[data-calendar-detail-download]').evaluate(link => link.click());
        const download = await downloaded;
        const calendarFile = await fs.promises.readFile(await download.path(), 'utf8');
        assert.ok(calendarFile.includes('DTSTART;VALUE=DATE:' + firstDate));
        assert.ok(calendarFile.includes('DTEND;VALUE=DATE:' + nextDate));
      }
    }
    await page.goto(url + '/?topic=all&lang=de&date=' + nextDate + '&place=berlin', {waitUntil:'domcontentloaded'});
    await page.locator('#moonIcon [data-moon-shadow]').waitFor({state:'attached'});
    assert.equal(await daily.locator('li').filter({hasText:period}).count(), 0);
    assert.equal(await calendar.locator('#calendarTimeline .calendar-item').filter({hasText:period}).count(), 0);
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks the Modern figures in the monthly card, year wheel and wheel detail.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @param {string} [language='de'] UI language for the descriptions.
 * @returns {Promise<void>} Resolves when all twelve figures, descriptions and sources render at mobile width.
 */
async function checkConstellationFigures(browser, url, language = 'de'){
  const page = await browser.newPage({viewport:{width:390, height:844}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?topic=all&lang=' + language + '&date=20270115&place=berlin', {waitUntil:'domcontentloaded'});
    const dialog = page.locator('#constellationYearDetailDialog');
    const figures = [
      ['Orion', 21, 24], ['Gemini', 17, 16], ['Leo', 9, 10], ['Bootes', 9, 9],
      ['Virgo', 12, 12], ['Hercules', 18, 18], ['Scorpius', 13, 12], ['Cygnus', 10, 9],
      ['Pegasus', 14, 14], ['Andromeda', 6, 5], ['Taurus', 12, 12], ['Auriga', 6, 6]
    ];
    for (const [name, stars, lines] of figures) {
      const monthMap = page.locator('#constellationMap svg[aria-label$="' + name + '"]');
      await monthMap.waitFor({state:'attached'});
      const mini = page.locator('#constellationYearMap').getByRole('button', {name:new RegExp(name)});
      assert.equal(await monthMap.locator('.constellation-star').count(), stars, name);
      assert.equal(await monthMap.locator('.constellation-line').count(), lines, name);
      assert.equal(await mini.locator('.constellation-mini-star').count(), stars, name);
      assert.equal(await mini.locator('.constellation-mini-line').count(), lines, name);
      assert.equal(await mini.locator('.constellation-illustration').count(), 1, name + ' wheel artwork');
      assert.equal(await monthMap.locator('.constellation-illustration').count(), 1, name + ' monthly artwork');
      const miniatureStyles = await mini.evaluate(element => {
        const star = element.querySelector('.constellation-mini-star:not(.current)');
        const line = element.querySelector('.constellation-mini-line');
        const starStyle = getComputedStyle(star);
        const lineStyle = getComputedStyle(line);
        return {fill:starStyle.fill, stroke:lineStyle.stroke, strokeWidth:lineStyle.strokeWidth};
      });
      assert.equal(miniatureStyles.fill, 'rgb(37, 99, 235)', name + ' blue stars');
      assert.equal(miniatureStyles.stroke, 'rgb(148, 163, 184)', name + ' visible blue-grey connections');
      assert.ok(parseFloat(miniatureStyles.strokeWidth) > 0, name + ' connection width');
      await mini.press('Enter');
      await dialog.waitFor({state:'visible'});
      const detailMap = dialog.locator('#constellationYearDetailMap svg');
      assert.equal(await detailMap.locator('.constellation-star').count(), stars, name);
      assert.equal(await detailMap.locator('.constellation-line').count(), lines, name);
      const monthlyLabels = await monthMap.locator('.constellation-star-label').allTextContents();
      const detailLabels = await detailMap.locator('.constellation-star-label').allTextContents();
      assert.deepEqual(detailLabels, monthlyLabels, name);
      const labelsFit = await detailMap.evaluate(svg => {
        const {width, height} = svg.viewBox.baseVal;
        const boxes = Array.from(svg.querySelectorAll('.constellation-star-label'), label => label.getBBox());
        return boxes.every((box, index) => box.x >= 0 && box.y >= 0 && box.x + box.width <= width
          && box.y + box.height <= height && boxes.slice(index + 1).every(other =>
            box.x + box.width <= other.x || other.x + other.width <= box.x
            || box.y + box.height <= other.y || other.y + other.height <= box.y));
      });
      assert.ok(labelsFit, name + ' labels fit the mobile chart without overlapping');
      const description = dialog.locator('#constellationYearDetailDescription');
      const expected = await page.evaluate(({name, language}) => {
        const config = window.PLANETENUHR_CONSTELLATION_DESCRIPTIONS;
        return {entry:config.entries[name], labels:config.labels[language]};
      }, {name, language});
      assert.ok((await description.locator('[data-constellation-description-title]').textContent()).includes(expected.entry.abbreviation));
      if (name === 'Gemini' && language === 'de') {
        assert.equal(await mini.locator('.constellation-name-label').textContent(), 'Gemini');
        assert.equal(await dialog.getByRole('heading', {name:'Zwillinge (Gemini)',exact:true}).count(), 1);
        assert.equal(await description.locator('[data-constellation-abbreviation-label]').textContent(), 'Offizielles Kürzel');
        assert.equal(await description.locator('[data-constellation-abbreviation]').textContent(), 'Gem');
        assert.equal(await description.locator('[data-constellation-area-label]').textContent(), 'Fläche');
        assert.equal(await description.locator('[data-constellation-area]').textContent(), '514 Quadratgrad');
      }
      assert.equal(await description.locator('dd').count(), 5, name);
      const original = await page.evaluate(({name,language}) => {
        const figure = window.PLANETENUHR_PHENOMENA.constellations.find(item => item.name === name);
        return figure.highlight[language];
      }, {name,language});
      assert.ok((await description.locator('[data-constellation-description-intro]').innerText()).includes(original),
        name + ' original short description is preserved');
      assert.equal(await description.locator('dt').first().textContent(), expected.labels.location);
      const facts = await description.locator('dd').allTextContents();
      assert.ok(facts[1].length > 20 && facts[2].includes('mag'), name + ' season and brightness');
      assert.equal(facts[4], expected.entry.text[language].mythology);
      assert.equal(await description.locator('a').count(), 3, name);
      await description.locator('a').last().scrollIntoViewIfNeeded();
      assert.ok(await description.locator('a').last().isVisible(), name + ' sources reachable by scrolling');
      const geometry = await description.evaluate(element => {
        const bounds = element.getBoundingClientRect();
        const panel = element.closest('.diagram-detail-content');
        return {left:bounds.left, right:bounds.right, width:window.innerWidth,
          scrollWidth:panel.scrollWidth, clientWidth:panel.clientWidth};
      });
      assert.ok(geometry.left >= 0 && geometry.right <= geometry.width, name + ' description fits mobile width');
      assert.ok(geometry.scrollWidth <= geometry.clientWidth + 1, name + ' no horizontal scrolling');
      await dialog.press('Escape');
      await dialog.waitFor({state:'hidden'});
      if (name !== 'Auriga') {
        await page.locator('#btnSolarNextMonth').evaluate(button => button.click());
      }
    }
    assert.deepEqual(errors, [], 'Browser initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks all visibility profiles and the shared desktop/mobile dialog layout.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @param {string} [language='de'] Active profile language.
 * @returns {Promise<void>} Resolves when all 49 dialogs render complete, reachable content.
 */
async function checkConstellationVisibilityProfiles(browser, url, language = 'de'){
  const page = await browser.newPage({viewport:{width:390, height:844}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?topic=all&lang=' + language + '&date=20261118&place=berlin', {waitUntil:'domcontentloaded'});
    await page.locator('#constellationVisibilityYearTab').click();
    const entries = await page.evaluate(() => window.PLANETENUHR_CONSTELLATION_VISIBILITY.constellations);
    assert.equal(entries.length, 49);
    const dialog = page.locator('#constellationVisibilityDialog');
    for (const item of entries) {
      const opener = page.locator('#constellationVisibilityYearRows [data-constellation-detail="' + item.key + '"]');
      await opener.click();
      await dialog.waitFor({state:'visible'});
      const article = dialog.locator('.constellation-description');
      if (item.key === 'gemini' && language === 'de') {
        assert.equal(await dialog.getByRole('heading', {name:'Zwillinge (Gemini)',exact:true}).count(), 1);
        assert.equal(await article.locator('[data-constellation-abbreviation]').textContent(), 'Gem');
        assert.equal(await article.locator('[data-constellation-area]').textContent(), '514 Quadratgrad');
      }
      if (item.key === 'serpens_caput' && language === 'de') {
        assert.equal(await dialog.getByRole('heading', {name:'Kopf der Schlange (Serpens Caput)',exact:true}).count(), 1);
        assert.equal(await article.locator('[data-constellation-area]').textContent(), '637 Quadratgrad');
        assert.ok(await article.locator('[data-constellation-area-note]').isVisible());
        assert.match(await article.locator('[data-constellation-area-note]').textContent(), /gesamtes Sternbild Schlange/);
      }
      assert.equal(await article.locator('dd').count(), 5, item.key);
      assert.ok((await article.locator('[data-constellation-description-intro]').textContent()).length > 15, item.key);
      assert.ok((await article.locator('dd').nth(2).textContent()).includes('mag'), item.key);
      assert.ok(await article.locator('a').count() >= 2, item.key);
      assert.ok(await dialog.locator('#constellationVisibilityDetailFigure svg').count() > 0, item.key);
      const underlay = dialog.locator('.constellation-illustration');
      let expectedArt = 1;
      if (item.key === 'serpens_caput' || item.key === 'serpens_cauda') expectedArt = 0;
      assert.equal(await underlay.count(), expectedArt, item.key + ' correct artwork availability');
      if (expectedArt) {
        const href = await underlay.getAttribute('href');
        const loaded = await page.evaluate(href => new Promise(resolve => {
          const image = new Image();
          image.onload = () => resolve(image.naturalWidth > 0);
          image.onerror = () => resolve(false);
          image.src = href;
        }), href);
        assert.ok(loaded, item.key + ' artwork loads');
        assert.ok(await underlay.evaluate(image => {
          const nodes = [...image.parentNode.children];
          return getComputedStyle(image).pointerEvents === 'none'
            && nodes.indexOf(image) < nodes.indexOf(image.parentNode.querySelector('.constellation-line'))
            && nodes.indexOf(image) < nodes.indexOf(image.parentNode.querySelector('.constellation-star'));
        }), item.key + ' artwork stays below stars and lines');
      }
      await article.locator('a').last().scrollIntoViewIfNeeded();
      const bounds = await article.locator('a').last().boundingBox();
      const dialogBounds = await dialog.boundingBox();
      assert.ok(bounds.y >= dialogBounds.y && bounds.y + bounds.height <= dialogBounds.y + dialogBounds.height,
        item.key + ' source links reachable inside the dialog');
      assert.ok(await dialog.locator('.constellation-detail-layout').evaluate(element => element.scrollWidth <= element.clientWidth + 1),
        item.key + ' content fits mobile width');
      await dialog.press('Escape');
    }
    await page.setViewportSize({width:1280,height:900});
    await page.locator('#constellationVisibilityYearRows [data-constellation-detail="andromeda"]').click();
    const figure = await dialog.locator('.constellation-detail-visual').boundingBox();
    const article = await dialog.locator('.constellation-description').boundingBox();
    assert.ok(figure.x + figure.width <= article.x, 'Desktop figure and profile appear side by side');
    assert.deepEqual(errors, [], 'Constellation visibility initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks that monthly enlargements retain the compass copy and only show useful scrolling hints.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when full content survives cloning and responds to viewport changes.
 */
async function checkMonthlyConstellationEnlargement(browser, url){
  const page = await browser.newPage({viewport:{width:1280,height:1000}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    for (const language of ['de','en','fr']) {
      await page.goto(url + '/?topic=all&lang=' + language + '&date=20271015&place=berlin', {waitUntil:'domcontentloaded'});
      const card = page.locator('[data-help-key="constellation_month"]');
      await card.locator('.diagram-open').waitFor();
      const originalCompass = await card.locator('#constellationSkyHint').innerText();
      const originalSummary = await card.locator('#constellationSummary').innerText();
      const originalLegend = await card.locator('#constellationLegend').innerText();
      await card.locator('.diagram-open').click();
      const dialog = page.locator('#diagramDetailDialog');
      await dialog.waitFor({state:'visible'});
      assert.equal(await dialog.locator('.constellation-skyhint').innerText(), originalCompass);
      assert.equal(await dialog.locator('.constellation-summary').innerText(), originalSummary);
      assert.equal(await dialog.locator('.legend-small').innerText(), originalLegend);
      assert.equal(await dialog.locator('.constellation-skyhint svg').count(), 1);
      assert.ok(await dialog.locator('#diagramDetailHint').isHidden(), 'No scrolling hint on a roomy desktop');
      await page.setViewportSize({width:390,height:844});
      await page.waitForFunction(() => !document.getElementById('diagramDetailHint').hidden);
      const scrolls = await dialog.locator('#diagramDetailContent').evaluate(element =>
        element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight);
      assert.ok(scrolls, 'Mobile instructions match actual overflow');
      assert.equal(await dialog.locator('.constellation-skyhint-copy').count(), 1);
      await page.setViewportSize({width:1280,height:1000});
      await page.waitForFunction(() => document.getElementById('diagramDetailHint').hidden);
      await dialog.locator('#diagramDetailClose').click();
    }
    assert.deepEqual(errors, [], 'Monthly constellation initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Activates a mobile control through the pointer support of the test browser.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {import('playwright').Locator} button Control to activate. @returns {Promise<void>}
 */
function activateMobileControl(browser, button){
  if (process.platform === 'win32' && browser.browserType().name() === 'webkit') {
    // The Windows WebKit test port emits touch events without a button click.
    return button.click();
  }
  return button.tap();
}

/** Checks touch targets, clipboard content and deep-link navigation on phones.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Synthetic local origin. @returns {Promise<void>}
 */
async function checkMobileCardLinks(browser, origin){
  const page = await browser.newPage({viewport:{width:320,height:740},isMobile:true,hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.route('**/*', route => serveDashboard(route, origin));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value:{async writeText(value){ window.copiedCardLink = value; }}
      });
    });
    const entry = origin + '/?topic=all&lang=de&date=20270310&place=Berlin&time=1234';
    await page.goto(entry, {waitUntil:'load'});
    for (const width of [320,390]) {
      await page.setViewportSize({width,height:740});
      // Measure final button widths after the card settings transition has finished.
      await page.locator('.card-header-button').evaluateAll(buttons =>
        Promise.allSettled(buttons.flatMap(button => button.getAnimations().map(animation => animation.finished))));
      const layoutIssues = await page.locator('.display-container:visible > .card-help').evaluateAll(headers => {
        return headers.flatMap(header => {
          const card = header.parentElement;
          const cardBounds = card.getBoundingClientRect();
          const title = card.querySelector('.group-title').getBoundingClientRect();
          const copyButton = header.querySelector('.card-link-button');
          const helpButton = header.querySelector('.card-help-button');
          const copy = copyButton.getBoundingClientRect();
          const help = helpButton.getBoundingClientRect();
          const settingsButton = header.querySelector('.card-external-settings');
          const settings = settingsButton.getBoundingClientRect();
          const copyIcon = getComputedStyle(copyButton, '::before');
          const helpIcon = getComputedStyle(helpButton, '::before');
          const iconGap = (help.left + help.width / 2 + new DOMMatrix(helpIcon.transform).m41) -
            (copy.left + copy.width / 2 + new DOMMatrix(copyIcon.transform).m41) -
            (parseFloat(copyIcon.width) + parseFloat(helpIcon.width)) / 2;
          const issues = [];

          /** Records a failed geometry comparison in CSS pixels.
           * @param {boolean} failed Whether the existing check failed. @param {string} condition Compared measurement.
           * @param {number} actual Measured value. @param {string} relation Required relationship.
           * @param {number|string} expected Reference value or permitted range. @returns {void}
           */
          function report(failed, condition, actual, relation, expected){
            if (failed) issues.push(card.dataset.helpKey + ': ' + condition + ' | actual ' + actual + ' px | expected ' + relation + ' ' + expected + ' px');
          }

          let minimumWidth = 44;
          if (settings.width) {
            minimumWidth = 26;
            const gearIcon = getComputedStyle(settingsButton, '::before');
            const gearGap = (copy.left + copy.width / 2 + new DOMMatrix(copyIcon.transform).m41) -
              (settings.left + settings.width / 2 + new DOMMatrix(gearIcon.transform).m41) -
              (parseFloat(copyIcon.width) + parseFloat(gearIcon.width)) / 2;
            report(settings.width !== copy.width,'settings.width vs copy.width',settings.width,'=',copy.width);
            report(settings.height !== copy.height,'settings.height vs copy.height',settings.height,'=',copy.height);
            report(settings.right > copy.left,'settings.right vs copy.left',settings.right,'≤',copy.left);
            report(settings.left < cardBounds.left,'settings.left vs card.left',settings.left,'≥',cardBounds.left);
            report(settings.top !== copy.top,'settings.top vs copy.top',settings.top,'=',copy.top);
            report(title.right > settings.left,'title.right vs settings.left',title.right,'≤',settings.left);
            report(Math.abs(gearGap - 4) > .5,'visible settings–copy icon gap',gearGap,'within','4 ± 0.5');
          }
          report(copy.width < minimumWidth,'copy.width',copy.width,'≥',minimumWidth);
          report(copy.height < 44,'copy.height',copy.height,'≥',44);
          report(copy.width !== help.width,'copy.width vs help.width',copy.width,'=',help.width);
          report(copy.height !== help.height,'copy.height vs help.height',copy.height,'=',help.height);
          report(copy.right > help.left,'copy.right vs help.left',copy.right,'≤',help.left);
          report(copy.top !== help.top,'copy.top vs help.top',copy.top,'=',help.top);
          report(copy.left < cardBounds.left,'copy.left vs card.left',copy.left,'≥',cardBounds.left);
          report(help.right > cardBounds.right,'help.right vs card.right',help.right,'≤',cardBounds.right);
          report(title.right > copy.left,'title.right vs copy.left',title.right,'≤',copy.left);
          report(Math.abs(iconGap - 4) > .5,'visible copy–help icon gap',iconGap,'within','4 ± 0.5');
          return issues;
        });
      });
      assert.equal(layoutIssues.length,0,'Card header geometry at ' + width + 'px:\n' + layoutIssues.join('\n'));
    }

    await page.setViewportSize({width:320,height:740});
    const card = page.locator('#skyCalendarCard');
    const copy = card.getByRole('button', {name:'Link zu dieser Kachel kopieren'});
    const help = card.getByRole('button', {name:'Mehr Info',exact:true});
    await help.click();
    await help.and(card.locator('[aria-expanded="true"]')).waitFor({timeout:5000});
    const beforeCopy = page.url();
    await copy.click();
    const status = card.locator('.card-link-status');
    await status.filter({hasText:'Link kopiert'}).waitFor({state:'visible'});
    assert.equal(await help.getAttribute('aria-expanded'), 'false');
    assert.equal(page.url(), beforeCopy);
    const copied = new URL(await page.evaluate(() => window.copiedCardLink));
    assert.equal(copied.hash, '#skyCalendarCard');
    assert.equal(copied.searchParams.get('card'), 'sky_calendar');
    assert.equal(copied.searchParams.get('date'), '20270310');
    assert.equal(copied.searchParams.get('time'), '1234');
    assert.equal(copied.searchParams.get('place'), 'Berlin');
    assert.equal(copied.searchParams.get('lang'), 'de');
    await status.filter({hasText:'Link kopiert'}).waitFor({state:'hidden'});
    await page.goto(copied.href, {waitUntil:'load'});
    await page.waitForFunction(() => {
      const card = document.getElementById('skyCalendarCard').getBoundingClientRect();
      return card.top >= 0 && card.top < window.innerHeight / 2;
    });
    assert.deepEqual(errors, [], 'Card link initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks that both live integrations require an active grant and respect expiry, refusal and revocation.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Synthetic local origin. @returns {Promise<void>}
 */
async function checkExternalContentConsent(browser, origin){
  const page = await browser.newPage({viewport:{width:320,height:740},isMobile:true,hasTouch:true});
  const errors = [];
  const requests = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.clock.install({time:new Date('2025-11-24T12:00:00Z')});
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return serveDashboard(route, origin);
      requests.push(url.hostname);
      if (url.hostname === 'services.swpc.noaa.gov') {
        return route.fulfill({headers:{'access-control-allow-origin':'*'},json:[{time_tag:'2026-11-24T12:00:00Z',kp_index:5}]});
      }
      if (url.hostname === 'public.api.bsky.app') {
        const handle = url.searchParams.get('actor');
        const post = {
          uri:'at://did:plc:test/app.bsky.feed.post/example',
          author:{handle, avatar:'https://cdn.bsky.app/avatar.png'},
          record:{createdAt:'2026-11-24T12:00:00Z',text:'Fixture'},
          embed:{images:[{fullsize:'https://cdn.bsky.app/post.png',alt:'Fixture image'}]}
        };
        return route.fulfill({headers:{'access-control-allow-origin':'*'},json:{feed:[{post}]}});
      }
      if (url.hostname === 'cdn.bsky.app') {
        return route.fulfill({path:path.join(root, 'favicon-32x32.png'),contentType:'image/png'});
      }
      return route.abort();
    });
    await page.goto(origin + '/?topic=all&lang=de', {waitUntil:'networkidle'});
    const aurora = page.locator('[data-help-key="aurora"]');
    const bluesky = page.locator('#bskyCard');
    const auroraCheck = aurora.locator('input[type="checkbox"]');
    const blueskyCheck = bluesky.locator('input[type="checkbox"]');
    const auroraSettings = aurora.getByRole('button', {name:'Einstellungen für Polarlicht-Daten'});
    const blueskySettings = bluesky.getByRole('button', {name:'Einstellungen für Bluesky-Feeds'});
    await auroraCheck.waitFor();
    await blueskyCheck.waitFor();
    assert.equal(await auroraCheck.isChecked(), false);
    assert.equal(await blueskyCheck.isChecked(), false);
    assert.deepEqual(requests, [], 'Initial load makes no third-party requests');

    await bluesky.getByRole('button', {name:'Ohne Live-Daten fortfahren'}).click();
    await page.waitForFunction(async () => {
      const preferences = window.PLANETENUHR_EXTERNAL_CONTENT_PREFERENCES.create(window);
      return (await preferences.readChoice('bsky_feed',2)).status === 'denied';
    });
    await auroraCheck.check();
    await aurora.locator('[id="auroraMeta"]').filter({hasText:'5.0'}).waitFor();
    assert.deepEqual(requests, ['services.swpc.noaa.gov'], 'Aurora consent only loads NOAA');

    await page.reload({waitUntil:'networkidle'});
    await aurora.locator('[id="auroraMeta"]').filter({hasText:'5.0'}).waitFor();
    assert.equal(await blueskySettings.getAttribute('aria-expanded'), 'false', 'Stored refusal suppresses the prompt');
    assert.ok(requests.every(host => host === 'services.swpc.noaa.gov'));
    const store = await page.evaluate(async () => {
      const preferences = window.PLANETENUHR_EXTERNAL_CONTENT_PREFERENCES.create(window);
      return [await preferences.read('aurora',1), await preferences.read('aurora',2),
        await preferences.read('unknown',1)];
    });
    assert.deepEqual(store, [true,false,false], 'IndexedDB grants only the saved provider and notice version');

    await activateMobileControl(browser, blueskySettings);
    await blueskyCheck.check();
    const image = bluesky.getByAltText('Fixture image').first();
    await image.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('#bskyPost .bsky-image')?.naturalWidth > 0);
    assert.ok(requests.includes('public.api.bsky.app') && requests.includes('cdn.bsky.app'));

    const deadline = await page.evaluate(async () => {
      const preferences = window.PLANETENUHR_EXTERNAL_CONTENT_PREFERENCES.create(window);
      return (await preferences.readChoice('aurora',1)).expiresAt;
    });
    await page.clock.setSystemTime(new Date(deadline - 60_000));
    await page.reload({waitUntil:'networkidle'});
    await aurora.locator('#auroraMeta').filter({hasText:'5.0'}).waitFor();
    await bluesky.getByAltText('Fixture image').first().waitFor();
    await page.clock.fastForward(120_000);
    await aurora.getByRole('status').filter({hasText:'Einwilligung ist abgelaufen'}).waitFor();
    await bluesky.getByRole('status').filter({hasText:'Einwilligung ist abgelaufen'}).waitFor();
    assert.equal(await bluesky.locator('#bskyPost img').count(), 0, 'Expiry clears previously shown images');
    requests.length = 0;
    await page.reload({waitUntil:'networkidle'});
    await aurora.getByRole('status').filter({hasText:'Einwilligung ist abgelaufen'}).waitFor();
    await bluesky.getByRole('status').filter({hasText:'Einwilligung ist abgelaufen'}).waitFor();
    assert.deepEqual(requests, [], 'Expired grants do not initiate requests after reload');

    await auroraCheck.check();
    await aurora.locator('#auroraMeta').filter({hasText:'5.0'}).waitFor();
    await blueskyCheck.check();
    await bluesky.getByAltText('Fixture image').first().waitFor();
    await activateMobileControl(browser, blueskySettings);
    await blueskyCheck.uncheck();
    assert.equal(await bluesky.locator('#bskyPost img').count(), 0);
    await activateMobileControl(browser, auroraSettings);
    await auroraCheck.uncheck();
    await page.waitForFunction(async () => {
      const preferences = window.PLANETENUHR_EXTERNAL_CONTENT_PREFERENCES.create(window);
      return (await preferences.readChoice('aurora',1)).status === 'denied' &&
        (await preferences.readChoice('bsky_feed',1)).status === 'denied';
    });
    requests.length = 0;
    await page.clock.setSystemTime(new Date('2028-11-24T12:00:00Z'));
    await page.reload({waitUntil:'networkidle'});
    await auroraSettings.waitFor();
    // Each control is enabled after its IndexedDB read, even when the panel is closed.
    const enabled = page.locator(':enabled');
    await auroraCheck.and(enabled).waitFor({state:'attached'});
    await blueskyCheck.and(enabled).waitFor({state:'attached'});
    assert.equal(await auroraSettings.getAttribute('aria-expanded'), 'false', 'An old revocation stays in force');
    assert.equal(await blueskySettings.getAttribute('aria-expanded'), 'false');
    assert.equal(await auroraCheck.isChecked(), false);
    assert.equal(await blueskyCheck.isChecked(), false);
    assert.deepEqual(requests, [], 'Reload after revocation makes no third-party requests');
    assert.deepEqual(errors, [], 'Consent initialization/runtime errors');
  } finally {
    await page.close();
  }
}

/** Checks that enlarged year-wheel profiles share the modal and restore chart position and focus.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Synthetic local origin. @returns {Promise<void>}
 */
async function checkEnlargedConstellationNavigation(browser, origin){
  const page = await browser.newPage({viewport:{width:390,height:740}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, origin));
  try {
    await page.goto(origin + '/?topic=all&lang=de&date=20270115&place=berlin', {waitUntil:'domcontentloaded'});
    const opener = page.locator('[data-help-key="constellation_year"]').getByRole('button', {name:'Grafik vergrößern'});
    const dialog = page.locator('#diagramDetailDialog');
    const chart = dialog.locator('#diagramDetailContent');
    const selection = chart.getByRole('button', {name:'Details zu Virgo öffnen'});
    const label = selection.locator('.constellation-name-label');
    const back = dialog.getByRole('button', {name:'Zurück zur Jahresuhr'});
    const close = dialog.getByRole('button', {name:'Schließen',exact:true});
    const profile = dialog.locator('#constellationYearDetailView');

    await opener.click();
    await label.evaluate(node => node.scrollIntoView({block:'center',inline:'center'}));
    const position = await chart.evaluate(node => [node.scrollLeft, node.scrollTop]);
    assert.ok(position.every(value => value > 0), 'This test exercises both scroll axes');
    // Click the visible text without asking Playwright to scroll the SVG text a second time.
    const point = await label.evaluate(node => {
      const bounds = node.getBoundingClientRect();
      return {x:bounds.x + bounds.width / 2,y:bounds.y + bounds.height / 2};
    });
    await page.mouse.click(point.x, point.y);
    await profile.waitFor({state:'visible'});
    assert.equal(await dialog.getByRole('heading', {name:'Jungfrau (Virgo)',exact:true}).evaluate(node => node === document.activeElement), true);
    assert.deepEqual(await page.locator('dialog[open]').evaluateAll(nodes => nodes.map(node => node.id)), ['diagramDetailDialog']);
    assert.ok(await profile.locator('#constellationYearDetailMap svg').count());

    await back.click();
    await selection.waitFor();
    assert.deepEqual(await chart.evaluate(node => [node.scrollLeft, node.scrollTop]), position);
    assert.equal(await selection.evaluate(node => node === document.activeElement), true);

    await selection.press('Enter');
    await profile.waitFor({state:'visible'});
    await page.keyboard.press('Escape');
    await selection.waitFor();
    assert.deepEqual(await chart.evaluate(node => [node.scrollLeft, node.scrollTop]), position);
    assert.equal(await selection.evaluate(node => node === document.activeElement), true);

    await selection.press('Space');
    await profile.waitFor({state:'visible'});
    await close.click();
    await dialog.waitFor({state:'hidden'});
    await page.waitForFunction(() => document.activeElement.matches('[data-help-key="constellation_year"] .diagram-open'));
    assert.equal(await page.locator('dialog[open]').count(), 0);
    assert.equal(await page.locator('#constellationYearDetailDialog #constellationYearDetailView').count(), 1);

    await opener.click();
    await chart.waitFor({state:'visible'});
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
    assert.deepEqual(errors, [], 'Year clock dialog errors');
  } finally {
    await page.close();
  }
}

/** Runs the browser regression matrix and always releases browser resources.
 * @returns {Promise<void>} Resolves when the matrix passes.
 */
/** Checks mission tab wiring and layout on a small viewport.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves after checking navigation and initialization.
 */
async function checkSpaceMissions(browser, url){
  const page = await browser.newPage({viewport:{width:375,height:812}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.clock.setFixedTime(new Date('2026-11-23T12:00:00Z'));
    await page.goto(url + '/?topic=all&lang=de&date=20261123');
    const missionCard = page.locator('.idefix-card');
    const helpButton = missionCard.locator('.card-help-button');
    await helpButton.click();
    const help = missionCard.locator('.card-help-popup');
    assert.ok(await help.isVisible());
    assert.match(await help.textContent(), /BepiColombo.*Dragonfly/s);
    assert.match(await help.textContent(), /globale Button „Heute“/);
    assert.doesNotMatch(await help.textContent(), /Dashboardzeit/);
    assert.equal(await help.getByRole('link', {name:'ESA · BepiColombo', exact:true}).getAttribute('href'), 'https://www.esa.int/bepicolombo');
    assert.equal(await help.locator('.card-help-formula-expr').count(), 6);
    assert.match(await help.textContent(), /Summe der Kreuzprodukte.*feste Zeichenpunkte/s);
    await helpButton.press('Escape');
    assert.equal(await help.isVisible(), false);
    const tabs = page.locator('#spaceMissionTabs');
    const buttons = tabs.getByRole('tab');
    assert.deepEqual(errors, []);
    assert.equal(await buttons.count(), 9);
    assert.ok(await page.locator('#idefixTime').isVisible());
    const idefixSlider = page.locator('#idefixTime');
    const idefixPlay = page.locator('#idefixPlay');
    await idefixSlider.press('Home');
    await idefixPlay.click();
    assert.equal(await idefixPlay.textContent(), 'Pause');
    await page.waitForFunction(() => Number(document.getElementById('idefixTime').value) > 0);
    for (const button of (await buttons.all()).slice(1,-1)) {
      await button.click();
      assert.equal(await idefixPlay.textContent(), 'Abspielen');
      const panel = page.locator('#' + await button.getAttribute('aria-controls'));
      assert.ok(await panel.isVisible());
      assert.equal(await missionCard.locator('.space-mission-panel:visible').count(), 1);
      assert.ok(await panel.locator('time').count() > 0);
      assert.ok(await panel.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
      const slider = panel.locator('.mission-time');
      const readout = panel.locator('.mission-time-readout');
      assert.ok(await slider.isVisible());
      assert.ok(await panel.locator('.mission-animation-links a:visible').count() > 0);
      await slider.press('Home');
      const before = await readout.textContent();
      const route = panel.locator('.mission-route-overview');
      const elapsedLength = () => panel.locator('.mission-tracked-path, .mission-predicted-path')
        .evaluateAll(paths => paths.reduce((total, path) => total + path.getTotalLength(), 0));
      const hasOverview = await route.evaluate(path => path.getTotalLength() > 0);
      if (hasOverview) {
        assert.equal(await elapsedLength(), 0);
      }
      await slider.press('End');
      assert.notEqual(await readout.textContent(), before);
      if (hasOverview) {
        assert.ok(await elapsedLength() > 0);
      }
    }
    await tabs.getByRole('tab',{name:'ESCAPADE',exact:true}).click();
    const escapade = page.locator('#space-mission-escapade');
    const twinSlider = escapade.locator('.mission-time');
    assert.equal(await twinSlider.count(),1);
    await page.locator('#btnSolarTodayMobile').click();
    assert.match(await escapade.locator('.mission-time-readout').textContent(), /23\.11\.2026.*vorausberechnet/i);
    for (const name of ['Blue','Gold']) {
      const source = escapade.getByRole('link',{name:'NASA/JPL Horizons · ' + name,exact:true});
      assert.equal(new URL(await source.getAttribute('href')).hostname,'ssd.jpl.nasa.gov');
    }
    const blueProbe = escapade.locator('.mission-probe');
    const goldProbe = escapade.locator('.mission-mio');
    assert.equal(await blueProbe.locator('text').textContent(),'Blue');
    assert.equal(await goldProbe.locator('text').textContent(),'Gold');
    assert.ok(await goldProbe.isVisible());
    assert.ok(await escapade.locator('.mission-secondary-tracked').evaluate(path => path.getTotalLength() > 0));
    assert.ok(await escapade.locator('.mission-mio-track').evaluate(path => path.getTotalLength() > 0));
    await twinSlider.press('End');
    assert.equal(await goldProbe.isVisible(),false);
    for (const [name,time] of [['Blue','10:00'],['Gold','11:00']]) {
      await escapade.getByRole('button',{name:new RegExp(name + ': Erdvorbeiflug')}).click();
      assert.equal(await escapade.getByRole('button',{name:'Erdvorbeiflug',exact:true}).getAttribute('aria-pressed'),'true');
      assert.match(await escapade.locator('.mission-time-readout').textContent(), new RegExp(time));
      assert.notEqual(await blueProbe.getAttribute('transform'), await goldProbe.getAttribute('transform'));
      assert.ok(await goldProbe.isVisible());
    }
    await escapade.locator('.mission-3d-launch').click();
    const twinDialog = page.locator('#spaceMission3DDialog');
    await twinDialog.locator('[data-body="escapade-gold"]').waitFor();
    assert.ok(await twinDialog.locator('.mission-secondary-tracked').evaluate(path => path.getTotalLength() > 0));
    await twinDialog.locator('.mission-3d-close').click();
    for (const [name,day] of [['Gold','7'],['Blue','9']]) {
      await escapade.getByRole('button',{name:new RegExp(name + ': erste Annäherung an Mars')}).click();
      assert.equal(await escapade.getByRole('button',{name:'Am Mars',exact:true}).getAttribute('aria-pressed'),'true');
      assert.match(await escapade.locator('.mission-time-readout').textContent(), new RegExp('^0?' + day + '\\..*2027.*00:30.*vorausberechnet','i'));
      assert.equal(await escapade.locator('.mission-center text').textContent(),'Mars');
      assert.ok(await goldProbe.isVisible());
    }
    await escapade.locator('.mission-3d-launch').click();
    await twinDialog.locator('[data-body="escapade-gold"]').waitFor();
    assert.ok(await twinDialog.locator('.mission-mio-track').evaluate(path => path.getTotalLength() > 0));
    await twinDialog.locator('.mission-3d-close').click();
    await twinSlider.press('End');
    assert.equal(await goldProbe.isVisible(),false);
    assert.ok(await blueProbe.isVisible());
    await buttons.nth(2).click();
    const hera = page.locator('#space-mission-hera');
    const heraSlider = hera.locator('.mission-time');
    const didymosMarker = hera.locator('.mission-reference-target');
    assert.ok(await hera.locator('.mission-target-orbit').evaluate(path => path.getTotalLength() > 0));
    assert.equal(await didymosMarker.textContent(), 'Didymos');
    await heraSlider.press('Home');
    const beginning = await didymosMarker.getAttribute('transform');
    await heraSlider.press('End');
    assert.notEqual(await didymosMarker.getAttribute('transform'), beginning);
    assert.equal(await hera.locator('.mission-distance').isVisible(), false);
    await hera.getByRole('button', {name:'Bei Didymos'}).click();
    assert.ok(await hera.locator('.mission-center .mission-didymos-outline').isVisible());
    assert.equal(await hera.locator('.mission-center circle').count(), 0);
    await heraSlider.press('Home');
    assert.match(await hera.locator('.mission-distance').textContent(), /30,3 km/);
    await heraSlider.press('End');
    assert.match(await hera.locator('.mission-distance').textContent(), /32,5 km/);
    assert.match(await hera.locator('.mission-animation-source').textContent(), /vergrößert dargestellt/);
    assert.match(await hera.locator('.space-mission-timeline').textContent(), /Juventas landet auf Dimorphos.*Mögliche Landung von Hera.*Wird erwogen/s);
    const bepi = page.locator('#space-mission-bepicolombo');
    await buttons.nth(1).click();
    const arrival = bepi.getByRole('button', {name:'Einschuss in die Merkurumlaufbahn',exact:true});
    assert.match(await arrival.locator('xpath=../..').textContent(), /Softwarefehler.*75 Stunden.*58 Stunden/s);
    await arrival.click();
    assert.equal(await bepi.getByRole('button', {name:'Um Merkur'}).getAttribute('aria-pressed'),'true');
    assert.equal(await bepi.locator('.mission-time').inputValue(),'0');
    assert.match(await bepi.locator('.mission-time-readout').textContent(), /18:24.*rekonstruierte Bahn/);
    assert.ok(await bepi.getByRole('link',{name:'ESA SPICE · MPO',exact:true}).isVisible());
    assert.match(await bepi.locator('.mission-animation-source').textContent(), /Draufsicht/);
    const orbitBounds = await bepi.locator('.mission-route-overview').evaluate(path => {
      const {width, height} = path.getBBox();
      return {width, height};
    });
    // The highly elliptical orbits remain elongated. This checks that the view is no longer edge-on.
    const proportion = Math.min(orbitBounds.width, orbitBounds.height) / Math.max(orbitBounds.width, orbitBounds.height);
    assert.ok(proportion > .4, 'Mercury orbit projection aspect ratio: ' + proportion);
    await bepi.locator('.mission-time').press('Home');
    assert.equal(await bepi.locator('.mission-mio').evaluate(node => node.style.display), 'none');
    await bepi.locator('.mission-journey-main .mission-3d-launch').press('Enter');
    const mercuryDialog = page.locator('#spaceMission3DDialog');
    await mercuryDialog.locator('.mission-3d-plot svg[data-body="mercury"]').waitFor();
    assert.ok(await mercuryDialog.locator('.mission-route-overview').evaluate(path => path.getTotalLength()) > 0);
    assert.equal(await mercuryDialog.locator('.mission-time').inputValue(),'0');
    await mercuryDialog.locator('.mission-3d-close').click();
    await bepi.locator('.mission-time').press('End');
    assert.equal(await bepi.locator('.mission-mio').evaluate(node => node.style.display), '');
    await bepi.locator('.mission-play').click();
    assert.equal(await bepi.locator('.mission-play').textContent(), 'Pause');
    const dragonflyTab = tabs.getByRole('tab',{name:'Dragonfly',exact:true});
    await dragonflyTab.click();
    assert.equal(await bepi.locator('.mission-play').textContent(), 'Abspielen');
    assert.match(await page.locator('#space-mission-dragonfly .mission-time-readout').textContent(), /Aufsetzen/);
    await dragonflyTab.press('Home');
    assert.equal(await buttons.first().getAttribute('aria-selected'), 'true');
    assert.ok(await page.locator('#idefixTime').isVisible());
    async function labelTypography(selector) {
      await page.waitForFunction(selector => {
        const label = document.querySelector(selector);
        const transform = label?.getScreenCTM();
        return transform && Math.abs(parseFloat(getComputedStyle(label).fontSize) * transform.a - 12) < .1;
      }, selector);
      return page.locator(selector).evaluate(label => getComputedStyle(label).fontFamily);
    }
    for (const width of [375, 1280]) {
      await page.setViewportSize({width, height:812});
      await buttons.first().click();
      const family = await labelTypography('#idefixPlot .idefix-sun text');
      await buttons.nth(1).click();
      assert.equal(await labelTypography('#space-mission-bepicolombo .mission-center text'), family);
    }
    const bepiSlider = bepi.locator('.mission-time');
    const bepiReadout = bepi.locator('.mission-time-readout');
    await page.locator('#btnSolarToday').click();
    assert.match(await bepiReadout.textContent(), /23\. Nov\. 2026/);
    await bepiSlider.press('Home');
    assert.doesNotMatch(await bepiReadout.textContent(), /23\. Nov\. 2026/);
    await page.locator('#btnSolarNextMonth').evaluate(button => button.click());
    assert.match(await bepiReadout.textContent(), /23\.12\.2026/);
    await page.locator('#solarDateSlider').press('Home');
    assert.match(await bepi.locator('.mission-dashboard-status').textContent(), /keine Position/);
    assert.match(await bepiReadout.textContent(), /23\.12\.2026/);
    await page.locator('#btnSolarToday').click();
    assert.match(await bepiReadout.textContent(), /23\.11\.2026/);
    await buttons.first().click();
    const todayValue = await idefixSlider.inputValue();
    await idefixSlider.press('End');
    await page.setViewportSize({width:375, height:812});
    await page.locator('#btnSolarTodayMobile').click();
    assert.equal(await idefixSlider.inputValue(), todayValue);
    await dragonflyTab.click();
    const dragonfly = page.locator('#space-mission-dragonfly');
    assert.equal(await page.locator('.mission-sync, [data-idefix-action="shared"]').count(), 0);
    assert.match(await dragonfly.locator('.mission-time-readout').textContent(), /Aufsetzen/);

    await tabs.getByRole('tab',{name:'Äußeres Sonnensystem',exact:true}).press('Enter');
    const outer = page.locator('#space-mission-outer');
    const voyager1Tab = outer.getByRole('tab',{name:'Voyager 1',exact:true});
    const voyager2Tab = outer.getByRole('tab',{name:'Voyager 2',exact:true});
    const voyager1 = page.locator('#space-mission-voyager1');
    const voyager2 = page.locator('#space-mission-voyager2');
    assert.equal(await voyager1Tab.getAttribute('aria-selected'),'true');
    assert.ok(await voyager1.locator('.mission-ecliptic-plane').isVisible());
    assert.match(await voyager1.locator('.mission-distance').textContent(),/nördlich der Ekliptik/);
    await voyager1.getByRole('button',{name:'Jupitervorbeiflug',exact:true}).press('Enter');
    assert.deepEqual(await voyager1.locator('.mission-animation-views button').allTextContents(),
      ['Planetenreise','Interstellarer Weiterflug']);
    assert.equal(await voyager1.getByRole('button',{name:'Planetenreise',exact:true}).getAttribute('aria-pressed'),'true');
    assert.match(await voyager1.locator('.mission-time-readout').textContent(),/12:05.*rekonstruierte Bahn/);
    const jupiterDetail = voyager1.locator('.mission-flyby');
    assert.equal(await jupiterDetail.locator('h4').textContent(),'Nahansicht · Jupiter');
    assert.ok(await jupiterDetail.isVisible());
    assert.ok(await voyager1.locator('.mission-ecliptic-plane').isVisible());
    const jupiterSlider = voyager1.locator('.mission-time');
    const jupiterMinute = Number(await jupiterSlider.inputValue());
    const flybyProbe = jupiterDetail.locator('.mission-probe');
    const flybyPlot = jupiterDetail.locator('.mission-flyby-plot');
    const closest = await flybyProbe.getAttribute('transform');
    const closestWidth = await flybyPlot.evaluate(plot => plot.viewBox.baseVal.width);
    await jupiterSlider.fill(String(jupiterMinute - 1440));
    assert.notEqual(await flybyProbe.getAttribute('transform'),closest);
    assert.ok(await flybyPlot.evaluate(plot => plot.viewBox.baseVal.width) > closestWidth);
    assert.match(await jupiterDetail.locator('.mission-flyby-distance').textContent(),/km vom Zentrum/);
    assert.equal(await jupiterDetail.getByRole('link').count(),1);
    await jupiterSlider.fill(String(jupiterMinute + 10080));
    assert.ok(!(await jupiterDetail.isVisible()));
    await jupiterSlider.fill(String(jupiterMinute));
    assert.ok(await jupiterDetail.isVisible());

    /** Checks the drawing order of the Sun, planets and spacecraft in the oblique view.
     * @param {import('playwright').Locator} panel Visible Voyager panel on the planetary view.
     * @param {string} key Heliocentric Horizons series for this probe.
     * @returns {Promise<void>} Resolves when both sides of the orbits match the projection.
     */
    async function checkDepthOrder(panel,key) {
      const slider = panel.locator('.mission-time');
      const earthOrders = new Set();
      const jupiterOrders = new Set();
      for (const minute of ['0','131400','262800','394200','800000','1500000']) {
        await slider.fill(minute);
        const {ordered,earthInFront,probeInFront} = await panel.locator('.mission-journey-main .mission-reference-bodies').evaluate((layer,selection) => {
          const rows = window.PLANETENUHR_SPACE_MISSION_TRAJECTORIES[selection.key].rows;
          const date = new Date(rows[0][0] + Number(selection.minute) * 60000);
          const inclination = 22 * Math.PI / 180;
          const depths = [];
          for (const node of layer.children) {
            let position = {x:0,z:0};
            if (node.dataset.planet) {
              position = window.PLANETENUHR_PLANET_MODEL.heliocentricPosition(node.dataset.planet,date);
            } else if (node.classList.contains('mission-probe')) {
              position = window.PLANETENUHR_IDEFIX_MODEL.positionAt(rows,date);
            }
            depths.push(-position.x * Math.cos(inclination) + position.z * Math.sin(inclination));
          }
          const sun = layer.querySelector('.mission-center');
          const earth = layer.querySelector('[data-planet="earth"]');
          const jupiter = layer.querySelector('[data-planet="jupiter"]');
          const probe = layer.querySelector('.mission-probe');
          return {
            ordered:depths.slice(1).every((depth,index) => depth >= depths[index]),
            earthInFront:Boolean(sun.compareDocumentPosition(earth) & Node.DOCUMENT_POSITION_FOLLOWING),
            probeInFront:Boolean(jupiter.compareDocumentPosition(probe) & Node.DOCUMENT_POSITION_FOLLOWING)
          };
        },{key,minute});
        assert.ok(ordered,key + ' depth order at mission minute ' + minute);
        earthOrders.add(earthInFront);
        jupiterOrders.add(probeInFront);
      }
      assert.equal(earthOrders.size,2,'Earth passes both in front of and behind the Sun');
      assert.equal(jupiterOrders.size,2,'Voyager passes both in front of and behind Jupiter');
      const probe = panel.locator('.mission-journey-main .mission-probe .spacecraft-artwork');
      const planet = panel.locator('.mission-journey-main .mission-planet[data-planet="jupiter"] [data-body-disc]');
      assert.ok((await probe.boundingBox()).width < (await planet.boundingBox()).width);
    }

    await voyager1.getByRole('button',{name:'Planetenreise',exact:true}).press('Enter');
    await checkDepthOrder(voyager1,'voyager1');
    assert.ok(await voyager1.locator('.mission-planet[data-planet="saturn"] .body-ring').first().isVisible());
    await voyager1.getByRole('button',{name:'Vorbeiflüge an Saturn und Titan',exact:true}).press('Enter');
    assert.equal(await jupiterDetail.locator('h4').textContent(),'Nahansicht · Saturn');
    await voyager1.getByRole('button',{name:'Aufnahme „Pale Blue Dot“',exact:true}).press('Enter');
    const photograph = voyager1.locator('.mission-photo');
    assert.ok(await photograph.isVisible());
    assert.equal(await photograph.locator('time').getAttribute('datetime'),'1990-02-14');
    const earthPixel = await photograph.locator('.mission-photo-earth').boundingBox();
    assert.equal(earthPixel.width,1);
    assert.equal(earthPixel.height,1);
    assert.ok(!(await jupiterDetail.isVisible()));
    assert.match(await voyager1.locator('.mission-time-readout').textContent(),/1990/);
    const photoMinute = Number(await jupiterSlider.inputValue());
    const yearInMinutes = 365 * 1440;
    await jupiterSlider.fill(String(photoMinute - yearInMinutes - 1));
    assert.ok(!(await photograph.isVisible()));
    await jupiterSlider.fill(String(photoMinute - yearInMinutes));
    assert.ok(await photograph.isVisible());
    await jupiterSlider.fill(String(photoMinute + yearInMinutes + 1439));
    assert.ok(await photograph.isVisible());
    await jupiterSlider.fill(String(photoMinute + yearInMinutes + 1440));
    assert.ok(!(await photograph.isVisible()));
    const photoJump = voyager1.locator('[data-mission-photo-jump]');
    await photoJump.press('Enter');
    await photograph.waitFor({state:'visible'});
    assert.equal(Number(await jupiterSlider.inputValue()),photoMinute);
    await voyager1.getByRole('button',{name:'Planetenreise',exact:true}).press('Enter');
    await jupiterSlider.fill(String(Number(await jupiterSlider.getAttribute('max')) - 30000));
    await voyager1.getByRole('button',{name:'Abspielen',exact:true}).press('Enter');
    await photograph.waitFor({timeout:9000});
    assert.equal(await voyager1.getByRole('button',{name:'Interstellarer Weiterflug',exact:true}).getAttribute('aria-pressed'),'true');
    await voyager1.getByRole('button',{name:'Pause',exact:true}).press('Enter');
    await voyager1Tab.press('ArrowRight');
    assert.equal(await voyager2Tab.getAttribute('aria-selected'),'true');
    assert.match(await voyager2.locator('.mission-distance').textContent(),/südlich der Ekliptik/);
    await voyager2.getByRole('button',{name:'Vorbeiflüge an Neptun und Triton',exact:true}).press('Enter');
    const voyageDetail = voyager2.locator('.mission-flyby');
    assert.equal(await voyageDetail.locator('h4').textContent(),'Nahansicht · Neptun');
    assert.match(await voyager2.locator('.mission-time-readout').textContent(),/03:57.*rekonstruierte Bahn/);
    await voyager2.getByRole('button',{name:'Uranusvorbeiflug',exact:true}).press('Enter');
    assert.equal(await voyageDetail.locator('h4').textContent(),'Nahansicht · Uranus');
    await voyager2.getByRole('button',{name:'Jupitervorbeiflug',exact:true}).press('Enter');
    assert.equal(await voyageDetail.locator('h4').textContent(),'Nahansicht · Jupiter');
    await voyager2.getByRole('button',{name:'Planetenreise',exact:true}).press('Enter');
    assert.deepEqual(await voyager2.locator('.mission-planet-legend li:visible').allTextContents(),
      ['Erde','Jupiter','Saturn','Uranus','Neptun']);
    assert.deepEqual((await voyager2.locator('.mission-reference-bodies .mission-planet[data-planet] text').allTextContents()).sort(),
      ['Erde','Jupiter','Neptun','Saturn','Uranus']);
    await checkDepthOrder(voyager2,'voyager2');
    await voyager2.getByRole('button',{name:'Saturnvorbeiflug',exact:true}).press('Enter');
    assert.equal(await voyageDetail.locator('h4').textContent(),'Nahansicht · Saturn');
    assert.ok(await voyageDetail.locator('.mission-center .body-ring').first().isVisible());
    await page.setViewportSize({width:320,height:812});
    await page.waitForFunction(() => {
      const panel = document.getElementById('space-mission-voyager2');
      const overview = panel.querySelector('.mission-journey-main').getBoundingClientRect();
      const detail = panel.querySelector('.mission-flyby').getBoundingClientRect();
      return matchMedia('(max-width:759px)').matches && detail.top >= overview.bottom;
    });
    await page.setViewportSize({width:1280,height:812});
    await page.waitForFunction(() => {
      const panel = document.getElementById('space-mission-voyager2');
      const overview = panel.querySelector('.mission-journey-main').getBoundingClientRect();
      const detail = panel.querySelector('.mission-flyby').getBoundingClientRect();
      return matchMedia('(min-width:760px)').matches && detail.right <= overview.left;
    });
    await voyager2.getByRole('button',{name:'Interstellarer Weiterflug',exact:true}).press('Enter');
    assert.ok(!(await voyageDetail.isVisible()));
    assert.ok(!(await voyager2.locator('.mission-planet-legend').isVisible()));
    const voyagerTime = voyager2.locator('.mission-time');
    await voyagerTime.press('End');
    assert.match(await voyager2.locator('.mission-time-readout').textContent(),/2099.*Vorausberechnete Bahn/);
    assert.ok(await voyager2.locator('.mission-ecliptic-offset').evaluate(path => path.getTotalLength() > 0));
    for (const width of [320,1280]) {
      await page.setViewportSize({width,height:812});
      assert.ok(await voyager2.evaluate(panel => panel.scrollWidth <= panel.clientWidth + 1));
    }
    await voyager2.getByRole('button',{name:'Abspielen',exact:true}).press('Enter');
    await voyager2Tab.press('ArrowLeft');
    assert.equal(await voyager1Tab.getAttribute('aria-selected'),'true');
    assert.equal(await voyager2.locator('.mission-play').textContent(),'Abspielen');
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

/** Exercises the real-mission 3D dialog, gestures and shared playback.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Dashboard origin. @returns {Promise<void>} Browser check.
 */
async function checkMission3D(browser,origin) {
  const page = await browser.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await page.route('**/*',route => serveDashboard(route,origin));
  try {
    await page.goto(origin + '/?lang=de&date=20261123&card=idefix',{waitUntil:'domcontentloaded'});
    const dialog = page.locator('#spaceMission3DDialog');
    const route = dialog.locator('.mission-route-overview');
    const plot = dialog.locator('.mission-3d-plot');
    const close = dialog.getByRole('button',{name:'3D-Ansicht schließen',exact:true});
    const reset = dialog.getByRole('button',{name:'Standardansicht',exact:true});
    const mmx = page.locator('#spaceMissionIdefix .mission-3d-launch');
    const mmxArtwork = await page.locator('#spaceMissionIdefix [data-mission-title-artwork] use').getAttribute('href');
    assert.match(mmxArtwork,/assets\/images\/spacecraft\.svg\?v=[^#]+#mmx$/);
    assert.equal(await page.locator('#idefixProbe use').getAttribute('href'),mmxArtwork);
    const phobosMars = page.locator('#idefixPhobosMars [data-body-disc]');
    assert.match(await phobosMars.evaluate(disc => getComputedStyle(disc).fill),/#body-\d+-mars-ground/);
    await mmx.press('Enter');
    await dialog.locator('#idefixTime').waitFor();
    await page.waitForFunction(() => document.querySelector('#spaceMission3DDialog .mission-3d-plane').getTotalLength() > 0);
    assert.equal(await dialog.locator('[data-mission-title-artwork] use').getAttribute('href'),mmxArtwork);
    assert.equal(await plot.locator('[data-kind="probe"] use').getAttribute('href'),mmxArtwork);
    const milestoneList = dialog.locator('.mission-3d-milestones');
    await milestoneList.locator('summary').press('Enter');
    const mmxTime = dialog.locator('#idefixTime');
    const beforeJump = await mmxTime.inputValue();
    await milestoneList.locator('#idefixJumps button').first().press('Enter');
    assert.notEqual(await mmxTime.inputValue(),beforeJump);
    await activateMobileControl(browser,close);
    await page.waitForFunction(() => !document.querySelector('html').classList.contains('mission-3d-open'));
    assert.equal(await page.locator('#spaceMissionIdefix #idefixJumps').count(),1);
    await page.getByRole('tab',{name:'Dragonfly',exact:true}).press('Enter');
    const dragonfly = page.locator('#space-mission-dragonfly');
    const dragonflyArt = await dragonfly.locator('[data-mission-title-artwork] use').getAttribute('href');
    assert.equal(await dragonfly.locator('.mission-lander use').getAttribute('href'),dragonflyArt);
    await dragonfly.locator('.mission-3d-launch').press('Enter');
    assert.equal(await plot.locator('[data-kind="probe"] use').getAttribute('href'),dragonflyArt);
    await dialog.getByRole('slider').press('End');
    await dialog.locator('.mission-3d-status').filter({hasText:/Aufsetzen.*Schematische Darstellung/}).waitFor();
    await plot.press('Escape');
    await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));

    await page.getByRole('tab',{name:'Äußeres Sonnensystem',exact:true}).press('Enter');
    const voyager = page.locator('#space-mission-voyager1');
    await voyager.getByRole('button',{name:'Interstellarer Weiterflug',exact:true}).press('Enter');
    const mobileSlider = voyager.locator('#mission-time-voyager1');
    const photoJump = voyager.locator('[data-mission-photo-jump]');
    await activateMobileControl(browser,photoJump);
    const photoMinute = Number(await mobileSlider.inputValue());
    const maxMinute = Number(await mobileSlider.getAttribute('max'));
    await mobileSlider.press('Home');
    const mobilePhoto = voyager.locator('.mission-photo');
    await mobilePhoto.waitFor({state:'hidden'});
    await mobileSlider.scrollIntoViewIfNeeded();
    const sliderBounds = await mobileSlider.boundingBox();
    const position = {x:12 + (sliderBounds.width - 24) * photoMinute / maxMinute,y:sliderBounds.height / 2};
    if (process.platform === 'win32' && browser.browserType().name() === 'webkit') {
      await mobileSlider.click({position});
    } else {
      await mobileSlider.tap({position});
    }
    await mobilePhoto.waitFor({state:'visible'});
    const photoBounds = await mobilePhoto.boundingBox();
    assert.ok(photoBounds.y + photoBounds.height <= (await mobileSlider.boundingBox()).y,'The mobile photo stays above the slider while scrubbing');
    await voyager.getByRole('button',{name:'Planetenreise',exact:true}).press('Enter');
    const launch = voyager.locator('.mission-journey-main .mission-3d-launch');
    await launch.evaluate(node => node.scrollIntoView({block:'center'}));
    await launch.focus();
    const scrollBefore = await page.evaluate(() => scrollY);
    await launch.press('Enter');
    const modalSlider = dialog.locator('#mission-time-voyager1');
    await modalSlider.waitFor();
    await plot.locator('g[data-body="center"][data-kind="sun"]').waitFor();
    await page.waitForFunction(() => document.querySelector('#spaceMission3DDialog .mission-route-overview').getTotalLength() > 0);
    const standard = await route.getAttribute('d');
    await plot.press('ArrowRight');
    await page.waitForFunction(previous => document.querySelector('#spaceMission3DDialog .mission-route-overview').getAttribute('d') !== previous,standard);
    await reset.press('Enter');
    await page.waitForFunction(previous => document.querySelector('#spaceMission3DDialog .mission-route-overview').getAttribute('d') === previous,standard);
    const box = await plot.boundingBox();
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await plot.dispatchEvent('wheel',{clientX:x,clientY:y,deltaY:-260});
    await page.waitForFunction(previous => document.querySelector('#spaceMission3DDialog .mission-route-overview').getAttribute('d') !== previous,standard);
    const afterWheel = await route.getAttribute('d');
    await plot.dispatchEvent('pointerdown',{pointerType:'touch',pointerId:1,button:0,clientX:x,clientY:y});
    await plot.dispatchEvent('pointermove',{pointerType:'touch',pointerId:1,clientX:x + 20,clientY:y + 15});
    await plot.dispatchEvent('pointerup',{pointerType:'touch',pointerId:1});
    await page.waitForFunction(previous => document.querySelector('#spaceMission3DDialog .mission-route-overview').getAttribute('d') !== previous,afterWheel);
    const afterTurn = await route.getAttribute('d');
    await plot.dispatchEvent('pointerdown',{pointerType:'touch',pointerId:1,button:0,clientX:x - 20,clientY:y});
    await plot.dispatchEvent('pointerdown',{pointerType:'touch',pointerId:2,button:0,clientX:x + 20,clientY:y});
    await plot.dispatchEvent('pointermove',{pointerType:'touch',pointerId:1,clientX:x - 35,clientY:y + 12});
    await plot.dispatchEvent('pointermove',{pointerType:'touch',pointerId:2,clientX:x + 35,clientY:y + 12});
    await plot.dispatchEvent('pointerup',{pointerType:'touch',pointerId:1});
    await plot.dispatchEvent('pointerup',{pointerType:'touch',pointerId:2});
    await page.waitForFunction(previous => document.querySelector('#spaceMission3DDialog .mission-route-overview').getAttribute('d') !== previous,afterTurn);
    await modalSlider.fill('5000');
    await dialog.getByRole('button',{name:'Abspielen',exact:true}).press('Enter');
    await page.waitForFunction(() => Number(document.getElementById('mission-time-voyager1').value) > 5000);
    await dialog.getByRole('button',{name:'Pause',exact:true}).press('Enter');
    const stoppedAt = await modalSlider.inputValue();
    await plot.press('Escape');
    await page.waitForFunction(() => !document.querySelector('html').classList.contains('mission-3d-open'));
    assert.equal(await voyager.locator('#mission-time-voyager1').inputValue(),stoppedAt);
    assert.ok(Math.abs(await page.evaluate(() => scrollY) - scrollBefore) < 2);
    assert.ok(await launch.evaluate(button => document.activeElement === button));

    await voyager.getByRole('button',{name:'Planetenreise',exact:true}).press('Enter');
    const planetarySlider = voyager.locator('#mission-time-voyager1');
    await planetarySlider.fill(String(Number(await planetarySlider.getAttribute('max')) - 30000));
    await launch.press('Enter');
    await dialog.getByRole('button',{name:'Abspielen',exact:true}).press('Enter');
    const modalPhoto = dialog.locator('.mission-3d-photo .mission-photo-earth');
    await modalPhoto.waitFor({timeout:9000});
    const pixelBounds = await modalPhoto.boundingBox();
    assert.equal(pixelBounds.width,1);
    assert.equal(pixelBounds.height,1);
    const playbackStatus = dialog.locator('.mission-3d-status');
    await playbackStatus.filter({hasText:/Wiedergabe verlangsamt.*Pale Blue Dot/}).waitFor();
    const countdown = dialog.getByRole('timer');
    await countdown.waitFor();
    await dialog.getByRole('button',{name:'Pause',exact:true}).press('Enter');
    await dialog.locator('[data-mission-photo-jump]').press('Enter');
    const countdownAtStart = await dialog.getByRole('button',{name:'Abspielen',exact:true}).evaluate(button => {
      button.click();
      return button.parentElement.querySelector('[role="timer"]').textContent;
    });
    assert.equal(countdownAtStart,'Pale Blue Dot · Weiter in 15 s');
    await countdown.filter({hasText:/Pale Blue Dot · Weiter in (?:1[0-4]|[1-9]) s/}).waitFor();
    await dialog.getByRole('button',{name:'Pause',exact:true}).press('Enter');
    await countdown.waitFor({state:'hidden'});
    assert.equal(await dialog.locator('.mission-3d-photo time').getAttribute('datetime'),'1990-02-14');
    const capturedAt = Number(await modalSlider.inputValue());
    await modalSlider.fill(String(capturedAt - 30 * 1440));
    await modalPhoto.waitFor({state:'visible'});
    await modalSlider.fill(String(capturedAt - 366 * 1440));
    await modalPhoto.waitFor({state:'hidden'});
    await milestoneList.locator('summary').press('Enter');
    await milestoneList.getByRole('button',{name:'Jupitervorbeiflug',exact:true}).press('Enter');
    await playbackStatus.filter({hasText:'Jupitervorbeiflug'}).waitFor();
    assert.equal(await playbackStatus.textContent(),'Jupitervorbeiflug');
    const flyby = dialog.locator('.mission-3d-flyby .mission-flyby');
    await flyby.waitFor({state:'visible'});
    assert.equal(await flyby.locator('h4').textContent(),'Nahansicht · Jupiter');
    assert.ok((await flyby.boundingBox()).y >= (await plot.boundingBox()).y + (await plot.boundingBox()).height);
    const flybyProbe = flyby.locator('.mission-probe');
    const previousFlybyPosition = await flybyProbe.getAttribute('transform');
    await modalSlider.fill(String(Number(await modalSlider.inputValue()) + 60));
    assert.notEqual(await flybyProbe.getAttribute('transform'),previousFlybyPosition);
    await dialog.getByRole('button',{name:'Abspielen',exact:true}).press('Enter');
    await playbackStatus.filter({hasText:/Wiedergabe verlangsamt.*Jupitervorbeiflug/}).waitFor();
    await dialog.getByRole('button',{name:'Pause',exact:true}).press('Enter');
    await modalSlider.press('End');
    await playbackStatus.filter({hasText:'Ende des Zeitbereichs'}).waitFor();
    await flyby.waitFor({state:'hidden'});
    await activateMobileControl(browser,close);
    await page.waitForFunction(() => !document.querySelector('html').classList.contains('mission-3d-open'));
    assert.equal(await voyager.locator('.space-mission-timeline').count(),1);

    await page.getByRole('tab',{name:'Voyager 2',exact:true}).press('Enter');
    const voyager2 = page.locator('#space-mission-voyager2');
    await voyager2.getByRole('button',{name:'Vorbeiflüge an Neptun und Triton',exact:true}).press('Enter');
    await page.setViewportSize({width:1100,height:820});
    await voyager2.locator('.mission-journey-main .mission-3d-launch').press('Enter');
    await flyby.waitFor({state:'visible'});
    assert.equal(await flyby.locator('h4').textContent(),'Nahansicht · Neptun');
    const desktopDetail = await flyby.boundingBox();
    assert.ok(desktopDetail.x + desktopDetail.width <= (await plot.boundingBox()).x);
    // Use the keyboard throughout the desktop section. Mobile emulation retains its zoom after resizing.
    await close.press('Enter');
    await page.waitForFunction(() => !document.querySelector('html').classList.contains('mission-3d-open'));
    assert.ok(await voyager2.locator('.mission-flyby').isVisible());
    await page.setViewportSize({width:390,height:820});
    await voyager2.locator('.mission-flyby .mission-3d-launch').press('Enter');
    assert.match(await dialog.getByRole('heading').textContent(),/Neptun/);
    await dialog.locator('#mission-time-voyager2').fill('0');
    await page.waitForFunction(() => document.querySelector('#spaceMission3DTitle [data-mission-title-text]').textContent === 'Voyager 2');
    const closeBox = await close.boundingBox();
    assert.ok(closeBox.width >= 44 && closeBox.height >= 44);
    await activateMobileControl(browser,close);
    await page.waitForFunction(() => !document.querySelector('html').classList.contains('mission-3d-open'));
    assert.equal(await voyager2.locator('#mission-time-voyager2').inputValue(),'0');
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Checks Pioneer navigation, flybys and the locally hosted plaque.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Dashboard origin. @returns {Promise<void>} Browser check.
 */
async function checkPioneerMissions(browser,origin) {
  const page = await browser.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await page.route('**/*',route => serveDashboard(route,origin));
  try {
    await page.goto(origin + '/?lang=de&card=idefix',{waitUntil:'domcontentloaded'});
    const card = page.locator('[data-help-key="idefix"]');
    const helpButton = card.locator('.card-help-button');
    await helpButton.press('Enter');
    const plaqueFigure = card.locator('.card-help-figure').filter({has:page.locator('img[src="assets/images/pioneer-plaque.jpg"]')});
    const plaque = plaqueFigure.locator('img');
    await plaque.evaluate(image => image.scrollIntoView({block:'nearest',behavior:'instant'}));
    assert.equal(await plaque.getAttribute('src'),'assets/images/pioneer-plaque.jpg');
    await page.waitForFunction(() => document.querySelector('img[src="assets/images/pioneer-plaque.jpg"]').naturalWidth > 0);
    assert.match(await plaqueFigure.locator('figcaption').textContent(),/14 Pulsare.*NASA Ames/);
    await helpButton.press('Escape');
    await card.getByRole('tab',{name:'Äußeres Sonnensystem',exact:true}).press('Enter');
    const dialog = page.locator('#spaceMission3DDialog');
    const mainPlot = dialog.locator('.mission-3d-plot');
    const inset = dialog.locator('.mission-3d-flyby');
    for (const [name,id,events,lastEvent] of [
      ['Pioneer 10','pioneer10',[['Erster Jupitervorbeiflug','Jupiter','02:26']],'Letztes Signal auf der Erde empfangen'],
      ['Pioneer 11','pioneer11',[['Jupitervorbeiflug über die Polarregion','Jupiter','05:22'],
        ['Erster Saturnvorbeiflug','Saturn','16:31']],'Letzte technische Daten empfangen']
    ]) {
      await card.getByRole('tab',{name,exact:true}).press('Enter');
      const mission = card.locator('#space-mission-' + id);
      const spacecraft = await mission.locator('[data-mission-title-artwork] use').getAttribute('href');
      assert.match(spacecraft,/#pioneer$/);
      if (id === 'pioneer10') {
        await mission.getByRole('button',{name:'Start',exact:true}).press('Enter');
        const mars = mission.locator('.mission-planet[data-planet="mars"]');
        assert.equal(await mars.locator('text').textContent(),'Mars');
        const solarMars = page.locator('[data-solar-marker="mars"] [data-body-disc]');
        const marsColor = await solarMars.evaluate(disc => getComputedStyle(disc).fill.replace(/#body-\d+-/, '#'));
        assert.equal(await mars.locator('[data-body-disc]').evaluate(disc => getComputedStyle(disc).fill.replace(/#body-\d+-/, '#')),marsColor);
        const continents = mission.locator('.mission-planet[data-planet="earth"] .earth-globe path').first();
        assert.match(await continents.evaluate(path => getComputedStyle(path).fill),/#body-\d+-em-earth-land/);
        const earth = mission.locator('.mission-planet[data-planet="earth"] .earth-globe');
        assert.equal(await earth.locator('[data-earth-shadow]').evaluate(shadow => getComputedStyle(shadow).display),'none');
        assert.match(await earth.locator('[data-body-disc]').evaluate(disc => getComputedStyle(disc).fill),/#body-\d+-em-earth-sea/);
        const earthMoonShadow = page.locator('#earthMoonGlobe [data-earth-shadow]');
        assert.notEqual(await earthMoonShadow.evaluate(shadow => getComputedStyle(shadow).display),'none');
        const labelBoxes = await mission.locator('.mission-reference-bodies text').evaluateAll(labels =>
          labels.map(label => label.getBoundingClientRect().toJSON()));
        assert.ok(labelBoxes.every((box,index) => labelBoxes.slice(0,index).every(other =>
          box.right <= other.left || box.left >= other.right || box.bottom <= other.top || box.top >= other.bottom)),
          'Closest markers have separate labels at the Pioneer 10 launch');
        await mission.locator('.mission-journey-main .mission-3d-launch').press('Enter');
        const spatialMars = mainPlot.locator('g[data-body="mars"]');
        await spatialMars.waitFor();
        assert.equal(await spatialMars.locator('text').textContent(),'Mars');
        assert.equal(await spatialMars.locator('[data-body-disc]').evaluate(disc => getComputedStyle(disc).fill.replace(/#body-\d+-/, '#')),marsColor);
        const spatialEarth = mainPlot.locator('g[data-body="earth"] .earth-globe');
        assert.equal(await spatialEarth.locator('[data-earth-shadow]').evaluate(shadow => getComputedStyle(shadow).display),'none');
        assert.match(await spatialEarth.locator('path').first().evaluate(path => getComputedStyle(path).fill),/#body-\d+-em-earth-land/);
        await checkMobileMissionDepthOrder(page,mainPlot,dialog.locator('.mission-time'));
        await mainPlot.press('Escape');
        await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
      }
      for (const [event,planet,time] of events) {
        await mission.getByRole('button',{name:event,exact:true}).press('Enter');
        const detail = mission.locator('.mission-flyby');
        const bodyKey = planet.toLowerCase();
        assert.equal(await detail.locator('h4').textContent(),'Nahansicht · ' + planet);
        assert.equal(await detail.locator('.mission-probe use').getAttribute('href'),spacecraft);
        await page.waitForFunction(id => document.querySelector('#space-mission-' + id + ' .mission-flyby use').getBBox().width > 0,id);
        assert.ok(await detail.locator('svg.body-visual-scaled[data-body="' + bodyKey + '"]').isVisible());
        assert.match(await mission.locator('.mission-time-readout').textContent(),new RegExp(time));
        await mission.locator('.mission-journey-main .mission-3d-launch').press('Enter');
        await inset.waitFor({state:'visible'});
        assert.equal(await inset.locator('h4').textContent(),'Nahansicht · ' + planet);
        assert.equal(await mainPlot.locator('[data-kind="probe"] use').getAttribute('href'),spacecraft);
        const plotBounds = await mainPlot.boundingBox();
        assert.ok((await inset.boundingBox()).y >= plotBounds.y + plotBounds.height);
        if (planet === 'Saturn') assert.ok(await inset.locator('.body-ring').first().isVisible());
        await mainPlot.press('Escape');
        await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
        await detail.locator('.mission-3d-launch').press('Enter');
        await dialog.locator('[data-kind][data-body="planet"]').waitFor();
        assert.ok(await mainPlot.locator('svg.body-visual-scaled[data-body="' + bodyKey + '"]').isVisible());
        assert.match(await dialog.locator('h2').textContent(),new RegExp(planet));
        await mainPlot.press('Escape');
        await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
      }
      await mission.getByRole('button',{name:lastEvent,exact:true}).press('Enter');
      assert.equal(await mission.getByRole('button',{name:'Interstellarer Weiterflug',exact:true}).getAttribute('aria-pressed'),'true');
      await mission.getByRole('slider').press('End');
      assert.match(await mission.locator('.mission-time-readout').textContent(),/Vorausberechnete Bahn/);
    }
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Checks the New Horizons milestones, shared symbol, encounter graphics and licensed picture.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Dashboard origin. @returns {Promise<void>} Browser check.
 */
async function checkNewHorizons(browser,origin) {
  const page = await browser.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await page.route('**/*',route => serveDashboard(route,origin));
  try {
    await page.goto(origin + '/?lang=de&card=idefix',{waitUntil:'domcontentloaded'});
    const card = page.locator('[data-help-key="idefix"]');
    const help = card.locator('.card-help-button');
    await help.press('Enter');
    const photo = card.locator('img[src="assets/images/arrokoth-iau.jpg"]');
    await photo.evaluate(image => image.scrollIntoView({block:'nearest',behavior:'instant'}));
    await page.waitForFunction(() => document.querySelector('img[src="assets/images/arrokoth-iau.jpg"]').naturalWidth === 1302);
    const caption = card.locator('.card-help-figure').filter({has:page.locator('img[src="assets/images/arrokoth-iau.jpg"]')}).locator('figcaption');
    assert.match(await caption.textContent(),/Roman Tkachenko/);
    assert.equal(await caption.getByRole('link',{name:'CC BY 4.0'}).getAttribute('href'),'https://creativecommons.org/licenses/by/4.0/');
    await help.press('Escape');
    await card.getByRole('tab',{name:'Äußeres Sonnensystem',exact:true}).press('Enter');
    await card.getByRole('tab',{name:'New Horizons',exact:true}).press('Enter');
    const mission = card.locator('#space-mission-newhorizons');
    const main = mission.locator('.mission-journey-main');
    const symbol = await mission.locator('[data-mission-title-artwork] use').getAttribute('href');
    assert.match(symbol,/#newhorizons$/);
    assert.deepEqual(await mission.locator('.mission-event-jump').allTextContents(),
      ['Start','Swing-by an Jupiter','Plutovorbeiflug','Arrokoth-Vorbeiflug']);
    await mission.getByRole('button',{name:'Start',exact:true}).press('Enter');
    assert.equal(await mission.getByRole('slider').inputValue(),'0');
    assert.equal(await main.locator('.mission-probe use').getAttribute('href'),symbol);
    const pluto = main.locator('g.mission-reference-target[data-planet="pluto"]');
    await pluto.waitFor();
    assert.equal(await pluto.locator('text').textContent(),'Pluto');
    assert.ok(await pluto.locator('svg[data-body="pluto"]').isVisible());
    assert.ok(await main.locator('.mission-target-orbit').evaluate(path => path.getTotalLength() > 200));
    assert.equal(await main.locator('[data-planet="arrokoth"]').count(),0);
    const startingPosition = await pluto.getAttribute('transform');
    await mission.getByRole('button',{name:'Swing-by an Jupiter',exact:true}).press('Enter');
    assert.match(await mission.locator('.mission-time-readout').textContent(),/28\.\s*(?:02\.|Feb\.)\s*2007/);
    assert.notEqual(await pluto.getAttribute('transform'),startingPosition);
    const detail = mission.locator('.mission-flyby');
    await detail.waitFor({state:'hidden'});
    const dialog = page.locator('#spaceMission3DDialog');
    const plot = dialog.locator('.mission-3d-plot');
    const orbit3D = plot.locator('.mission-target-orbit');
    await main.locator('.mission-3d-launch').press('Enter');
    const pluto3D = plot.locator('g[data-body="pluto"]');
    await pluto3D.waitFor();
    assert.equal(await pluto3D.locator('text').textContent(),'Pluto');
    assert.ok(await pluto3D.locator('svg[data-body="pluto"]').isVisible());
    assert.equal(await plot.locator('g[data-body="arrokoth"]').count(),0);
    const orbitBeforeRotation = await orbit3D.getAttribute('d');
    assert.ok(orbitBeforeRotation.startsWith('M'));
    await plot.press('ArrowRight');
    await page.waitForFunction(oldPath =>
      document.querySelector('#spaceMission3DDialog .mission-target-orbit').getAttribute('d') !== oldPath,orbitBeforeRotation);
    await plot.press('Escape');
    await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
    for (const [event,target,key,time] of [
      ['Plutovorbeiflug','Pluto','pluto','11:50'],['Arrokoth-Vorbeiflug','Arrokoth','arrokoth','05:33']
    ]) {
      await mission.getByRole('button',{name:event,exact:true}).press('Enter');
      assert.equal(await detail.locator('h4').textContent(),'Nahansicht · ' + target);
      assert.match(await mission.locator('.mission-time-readout').textContent(),new RegExp(time));
      assert.equal(await detail.locator('.mission-probe use').getAttribute('href'),symbol);
      const targetArtwork = detail.locator('svg.body-visual-scaled[data-body="' + key + '"]');
      assert.ok(await targetArtwork.isVisible());
      if (key === 'arrokoth') assert.ok((await targetArtwork.boundingBox()).width >= 24);
      await main.locator('.mission-3d-launch').press('Enter');
      await dialog.locator('.mission-3d-flyby .body-visual-scaled[data-body="' + key + '"]').waitFor();
      assert.equal(await plot.locator('[data-kind="probe"] use').getAttribute('href'),symbol);
      await plot.press('Escape');
      await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
      await detail.locator('.mission-3d-launch').press('Enter');
      await plot.locator('svg.body-visual-scaled[data-body="' + key + '"]').waitFor();
      assert.equal(await plot.locator('[data-kind="probe"] use').getAttribute('href'),symbol);
      if (key === 'arrokoth') assert.match(await dialog.locator('.mission-3d-status').textContent(),/vergrößert/);
      await plot.press('Escape');
      await page.waitForFunction(() => !document.documentElement.classList.contains('mission-3d-open'));
    }
    await mission.getByRole('button',{name:'Weiterflug',exact:true}).press('Enter');
    await mission.getByRole('slider').press('End');
    assert.match(await mission.locator('.mission-time-readout').textContent(),/2049.*Vorausberechnete Bahn/);
    assert.ok(await pluto.isVisible());
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Verifies mobile 3D draw order on both sides of the Sun using independently selected conjunctions.
 * @param {import('playwright').Page} page Dashboard page.
 * @param {import('playwright').Locator} plot Active 3D trajectory.
 * @param {import('playwright').Locator} slider Mission time control. @returns {Promise<void>} Drawing-order check.
 */
async function checkMobileMissionDepthOrder(page,plot,slider) {
  const samples = await page.evaluate(() => {
    const rows = window.PLANETENUHR_SPACE_MISSION_TRAJECTORIES.pioneer10.rows;
    const inclination = 22 * Math.PI / 180;
    const sin = Math.sin(inclination);
    const cos = Math.cos(inclination);
    const result = [];
    for (const key of ['earth','mars']) {
      const closest = new Map();
      for (let day = 0; day < 730; day++) {
        const minute = day * 1440;
        const {x,y,z} = window.PLANETENUHR_PLANET_MODEL.heliocentricPosition(key,new Date(rows[0][0] + minute * 60000));
        const distance = Math.hypot(y,x * sin + z * cos);
        const front = -x * cos + z * sin > 0;
        if (!closest.has(front) || distance < closest.get(front).distance) {
          closest.set(front,{key,minute,front,distance});
        }
      }
      result.push(...closest.values());
    }
    return result;
  });
  assert.equal(samples.length,4);
  const earth = plot.locator('g[data-body="earth"] svg.body-visual-scaled');
  const instance = await earth.elementHandle();
  for (const {key,minute,front} of samples) {
    const planet = plot.locator('g[data-body="' + key + '"]');
    const before = await planet.getAttribute('transform');
    await slider.fill(String(minute));
    await page.waitForFunction(({key,before,front}) => {
      const layer = document.querySelector('#spaceMission3DDialog .mission-3d-markers');
      const body = layer.querySelector('g[data-body="' + key + '"]');
      const sun = layer.querySelector('[data-kind="sun"]');
      return body.getAttribute('transform') !== before
        && Boolean(sun.compareDocumentPosition(body) & Node.DOCUMENT_POSITION_FOLLOWING) === front;
    },{key,before,front});
  }
  assert.ok(await earth.evaluate((current,original) => current === original,instance));
  await instance.dispose();
}

/** Checks the November 2026 full Moon in Köln using two browser time zones.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves after checking the local time.
 */
async function checkCologneFullMoon(browser, url){
  for (const timezoneId of ['UTC', 'Asia/Tokyo']) {
    const page = await browser.newPage({timezoneId});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => serveDashboard(route, url));
    try {
      await page.goto(url + '/?topic=all&lang=de&date=20261123&place=cologne');
      assert.equal(await page.locator('#moonNextFull').textContent(), 'Nächster Vollmond: 24.11.2026 15:53');
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}

/** Checks saved-place persistence, URL conflict choices and immediate location URL updates.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves after checking the location-choice flow.
 */
async function checkLocationUrlChoice(browser, url){
  const page = await browser.newPage({viewport:{width:390,height:844}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('dialog', dialog => {
    errors.push(dialog.message());
    return dialog.dismiss();
  });
  await page.route('**/*', route => serveDashboard(route, url));
  try {
    await page.goto(url + '/?lang=de&place=cologne', {waitUntil:'domcontentloaded'});
    await page.locator('#btnDateMobileToggle').click();
    await page.locator('#locationSelector').waitFor();
    await page.waitForFunction(() => document.getElementById('locationSelector').value === 'cologne');
    assert.equal(await page.locator('.location-url-dialog').count(), 0, 'First deep link sets the initial place without a conflict prompt');
    assert.equal(await page.evaluate(() => localStorage.getItem('planetenuhr.selectedLocation')), 'cologne');

    await page.goto(url + '/?lang=de&place=berlin', {waitUntil:'domcontentloaded'});
    const prompt = page.locator('.location-url-dialog');
    await prompt.waitFor({state:'visible'});
    assert.match(await prompt.locator('[data-location-url-message]').textContent(), /Link wählt Berlin.*gespeicherter Ort ist Köln/);
    await prompt.locator('[data-location-url-keep]').click();
    await page.waitForFunction(() => document.getElementById('locationSelector').value === 'cologne');
    assert.equal(new URL(page.url()).searchParams.get('place'), 'Köln', 'Keeping the saved city replaces the conflicting URL value');

    await page.locator('#btnDateMobileToggle').click();
    await page.locator('#locationSelector').selectOption('berlin');
    await page.waitForFunction(() => new URL(location.href).searchParams.get('place') === 'Berlin');
    assert.equal(await page.evaluate(() => localStorage.getItem('planetenuhr.selectedLocation')), 'berlin');

    await page.goto(url + '/?lang=de&place=cologne', {waitUntil:'domcontentloaded'});
    await page.locator('.location-url-dialog').waitFor({state:'visible'});
    await page.locator('.location-url-dialog [data-location-url-accept]').click();
    await page.waitForFunction(() => document.getElementById('locationSelector').value === 'cologne');
    assert.equal(await page.evaluate(() => localStorage.getItem('planetenuhr.selectedLocation')), 'cologne');
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

/** Verifies the fictional mission dates, artwork, keyboard tabs and playback on a narrow viewport.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Synthetic local origin. @returns {Promise<void>}
 */
async function checkFictionalMissions(browser, origin){
  const page = await browser.newPage({viewport:{width:390,height:820}});
  const errors = [];
  const loadedAssets = new Set();
  const prefix = '/planetenuhr';
  const assetPaths = [prefix + '/assets/fictional-missions/scenes.svg',prefix + '/templates/fictional-missions.html'];
  page.on('response',response => {
    const url = new URL(response.url());
    if (url.origin === origin && assetPaths.includes(url.pathname) && response.ok()) {
      loadedAssets.add(url.pathname + url.search);
    }
  });
  page.on('pageerror',error => errors.push(error.message));
  page.on('dialog',dialog => {
    errors.push(dialog.message());
    return dialog.dismiss();
  });
  await page.route('**/*',route => serveDashboard(route,origin,prefix));
  try {
    await page.goto(origin + prefix + '/?lang=de&date=20261125&card=fictional_missions#card-fictional_missions',
      {waitUntil:'domcontentloaded',timeout:60000});
    const card = page.locator('#card-fictional_missions');
    const moon = card.getByRole('tab',{name:'Schritte auf dem Mond',exact:true});
    const odyssey = card.getByRole('tab',{name:'2001: Odyssee im Weltraum'});
    const interstellar = card.getByRole('tab',{name:'Interstellar',exact:true});
    const hailMary = card.getByRole('tab',{name:'Project Hail Mary',exact:true});
    const slider = card.getByRole('slider',{name:'Missionszeit (UTC)'});
    const readout = card.locator('[data-fictional-date]');
    const clocks = card.locator('[data-fictional-clocks]');
    const activeScene = card.locator('[data-fictional-scene]:not([hidden])');
    await moon.waitFor();
    const sizeControl = card.locator('.card-size-control');
    assert.equal(await sizeControl.count(),1);
    assert.equal(await sizeControl.locator('[data-card-size-option="wide"]').getAttribute('aria-pressed'),'true');
    await page.waitForFunction(() => {
      const rect = document.getElementById('card-fictional_missions').getBoundingClientRect();
      return rect.top >= 0 && rect.top < innerHeight / 2;
    });
    const release = await page.locator('meta[name="planetenuhr-version"]').getAttribute('content');
    assert.deepEqual([...loadedAssets].sort(),assetPaths.map(name => name + '?v=' + release));
    assert.equal(await card.getByRole('tab').count(),4);
    assert.equal(await moon.getAttribute('aria-selected'),'true');
    assert.equal(await readout.getAttribute('datetime'),'1954-07-17T08:00:00.000Z');

    const moonBody = activeScene.locator('[data-fictional-actor="moon"]');
    const outboundMoon = await moonBody.getAttribute('transform');
    await card.getByRole('button',{name:'Landung auf dem Mond',exact:true}).click();
    const lander = activeScene.locator('[data-fictional-actor="ship"]');
    const moonDescentStart = await lander.evaluate(actor => actor.transform.baseVal.getItem(0).matrix.f);
    await slider.fill('3.75');
    const descentProgress = await lander.evaluate(actor => actor.transform.baseVal.getItem(0).matrix.f);
    assert.ok(descentProgress > moonDescentStart + 60, 'The rocket descends onto the Moon');
    await card.getByRole('button',{name:'Erste Schritte auf dem Mond',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'moon-surface');
    assert.equal(await readout.getAttribute('datetime'),'1954-07-20T21:00:00.000Z');
    assert.equal(await lander.evaluate(actor => actor.transform.baseVal.getItem(0).matrix.f),208);
    assert.equal(await activeScene.locator('[data-fictional-extra="footsteps"] use').count(),8);
    assert.ok(await activeScene.locator('[data-fictional-extra="footsteps"]').isVisible());
    assert.ok(!(await activeScene.locator('[data-fictional-actor="rover"]').isVisible()));
    await card.getByRole('button',{name:'Erkundungsfahrt mit dem Mondpanzer',exact:true}).click();
    const rover = activeScene.locator('[data-fictional-actor="rover"]');
    const startPosition = await rover.getAttribute('transform');
    await slider.fill('5.5');
    assert.notEqual(await rover.getAttribute('transform'),startPosition);

    await card.getByRole('button',{name:'Rückflug zur Erde',exact:true}).click();
    const returnMoon = await moonBody.getAttribute('transform');
    assert.notEqual(returnMoon,outboundMoon);
    await slider.fill('7.5');
    assert.notEqual(await moonBody.getAttribute('transform'),returnMoon);
    await card.getByRole('button',{name:'Wiedereintritt und Landung auf der Erde',exact:true}).click();
    assert.notEqual(await moonBody.getAttribute('transform'),returnMoon);
    const orbitDeviation = await activeScene.evaluate(scene => {
      const earth = scene.querySelector('use[href="#fiction-earth-body"]').transform.baseVal.getItem(0).matrix;
      const orbit = scene.querySelector('[data-fictional-track="moon-orbit"]');
      const length = orbit.getTotalLength();
      const start = orbit.getPointAtLength(0);
      const radius = Math.hypot(start.x - earth.e,start.y - earth.f);
      return Math.max(...[.25,.5,.75,1].map(fraction => {
        const point = orbit.getPointAtLength(fraction * length);
        return Math.abs(Math.hypot(point.x - earth.e,point.y - earth.f) - radius);
      }));
    });
    assert.ok(orbitDeviation < .2, 'The Moon stays at a constant distance from Earth');

    await moon.press('ArrowRight');
    assert.equal(await odyssey.getAttribute('aria-selected'),'true');
    await card.getByRole('button',{name:'Anflug und Andocken an Raumstation V',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'odyssey-station');
    const station = activeScene.locator('[data-fictional-actor="station"]');
    const orion = activeScene.locator('[data-fictional-actor="orion"]');
    const orionStart = await orion.getAttribute('transform');
    await slider.fill('0.5');
    assert.match(await station.getAttribute('transform'),/rotate\(72\.5\)/);
    assert.notEqual(await orion.getAttribute('transform'),orionStart);
    await card.getByRole('button',{name:'Mondlandung auf der Clavius-Basis',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'odyssey-clavius');
    const aries = activeScene.locator('[data-fictional-actor="aries"]');
    const descentStart = await aries.evaluate(actor => actor.transform.baseVal.getItem(0).matrix.f);
    await slider.fill('1.9');
    const descentEnd = await aries.evaluate(actor => actor.transform.baseVal.getItem(0).matrix.f);
    assert.ok(descentEnd > descentStart + 120, 'Aries descends to the landing bay');
    await card.getByRole('button',{name:'Abschaltung von HAL',exact:true}).click();
    assert.ok(await activeScene.locator('[data-fictional-extra="halOff"]').isVisible());
    await interstellar.click();
    await card.getByRole('button',{name:'Rückkehr zur Endurance',exact:true}).click();
    assert.ok(await clocks.isVisible());
    assert.equal(await clocks.locator('[data-fictional-lander-clock]').getAttribute('datetime'),'2069-09-03T13:00:00.000Z');
    assert.equal(await clocks.locator('[data-fictional-endurance-clock]').getAttribute('datetime'),'2092-09-03T09:00:00.000Z');
    const clockBounds = await clocks.boundingBox();
    const sliderBounds = await slider.boundingBox();
    assert.ok(clockBounds.y + clockBounds.height <= sliderBounds.y, 'Both mission clocks sit above the slider');

    await card.getByRole('button',{name:'Landung auf Manns Eisplaneten',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'mann-surface');
    assert.ok(!(await clocks.isVisible()));
    await card.getByRole('button',{name:'Andocken an die taumelnde Endurance',exact:true}).click();
    await slider.fill('8.5');
    assert.match(await activeScene.locator('[data-fictional-actor="ring"]').getAttribute('transform'),/rotate\(180\)/);
    assert.match(await activeScene.locator('[data-fictional-actor="lander"]').getAttribute('transform'),/rotate\(180\)/);
    await card.getByRole('button',{name:'Coopers Rettung und Ankunft auf der Cooper Station',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'cooper-station');
    await card.getByRole('button',{name:'Brands Lager auf Edmunds’ Planet',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'edmunds-camp');

    await hailMary.click();
    assert.ok(!(await clocks.isVisible()));
    await card.getByRole('button',{name:'Die Schiffe verbinden sich über einen Tunnel',exact:true}).click();
    assert.ok(await activeScene.locator('[data-fictional-extra="tunnel"]').isVisible());
    await card.getByRole('button',{name:'Atmosphärenflug und Probenahme bei Adrian',exact:true}).click();
    assert.equal(await activeScene.getAttribute('data-fictional-scene'),'adrian');
    await card.getByRole('button',{name:'Graces Umkehr zu Rocky',exact:true}).click();
    assert.ok(await activeScene.locator('.fictional-route-abandoned').isVisible());
    assert.ok(await activeScene.locator('[data-fictional-extra="rescuePath"]').isVisible());
    await page.waitForFunction(() => {
      const figure = document.querySelector('.fictional-mission-figure').getBoundingClientRect();
      const controls = document.querySelector('.overlay-controls').getBoundingClientRect();
      return figure.top >= controls.bottom && figure.bottom <= innerHeight;
    });
    await card.getByRole('button',{name:'Ankunft bei Erid',exact:true}).click();
    assert.equal(await readout.getAttribute('datetime'),'2068-06-12T12:00:00.000Z');

    // Exercise all supplied scene references and SVG tracks through the actual card controls.
    const missing = await card.evaluate(node => {
      const failures = [];
      const tabs = node.querySelectorAll('[role="tab"]');
      window.PLANETENUHR_FICTIONAL_MISSIONS.forEach((mission,missionIndex) => {
        tabs[missionIndex].click();
        const buttons = node.querySelectorAll('[data-fictional-timeline] button');
        mission.events.forEach((event,eventIndex) => {
          buttons[eventIndex].click();
          const scene = node.querySelector('[data-fictional-scene]:not([hidden])');
          if (scene?.dataset.fictionalScene !== event.scene) {
            failures.push(event.key + ' scene');
            return;
          }
          for (const [actor] of event.motions || []) {
            const drawing = scene.querySelector('[data-fictional-actor="' + actor + '"]:not([hidden])');
            if (!drawing || !/^translate\([-\d.]+ [-\d.]+\)/.test(drawing.getAttribute('transform'))) {
              failures.push(event.key + ' ' + actor);
            }
          }
          for (const extra of event.show || []) {
            if (!scene.querySelector('[data-fictional-extra="' + extra + '"]:not([hidden])')) failures.push(event.key + ' ' + extra);
          }
        });
      });
      return failures;
    });
    assert.deepEqual(missing,[]);

    await moon.click();
    await slider.fill('0');
    await card.getByRole('button',{name:'Abspielen',exact:true}).click();
    await page.waitForFunction(() => Number(document.getElementById('fictionalMissionTime').value) > .02);
    await card.getByRole('button',{name:'Pause',exact:true}).click();
    const paused = await slider.inputValue();
    await odyssey.click();
    await moon.click();
    assert.equal(await slider.inputValue(),paused);
    await card.getByRole('button',{name:'Mehr Info',exact:true}).click();
    assert.equal(await card.locator('.card-help-popup .card-help-link').count(),5);
    await page.keyboard.press('Escape');
    for (const width of [320,390,1280]) {
      await page.setViewportSize({width,height:820});
      assert.ok(await card.evaluate(node => {
        const stage = node.querySelector('[data-fictional-stage]');
        const slider = node.querySelector('.mission-time');
        return node.scrollWidth <= node.clientWidth + 1 && stage.clientWidth > 200 && slider.clientWidth > 100;
      }), 'Card fits ' + width + 'px');
    }
    await page.setViewportSize({width:1600,height:900});
    let previousWidth = 0;
    for (const size of ['normal','wide','large']) {
      const option = sizeControl.locator('[data-card-size-option="' + size + '"]');
      await option.press('Enter');
      assert.equal(await option.getAttribute('aria-pressed'),'true');
      await page.waitForFunction(({size, previousWidth}) => {
        const node = document.getElementById('card-fictional_missions');
        return node.dataset.cardSize === size && node.getBoundingClientRect().width > previousWidth + 1;
      },{size,previousWidth});
      previousWidth = (await card.boundingBox()).width;
      assert.ok(await card.evaluate(node => {
        const stage = node.querySelector('[data-fictional-stage]');
        const slider = node.querySelector('.mission-time');
        return node.scrollWidth <= node.clientWidth + 1 && stage.clientWidth > 200 && slider.clientWidth > 100;
      }), 'Scene and controls fit size ' + size);
      assert.equal(await slider.inputValue(),paused);
    }
    await page.reload({waitUntil:'domcontentloaded'});
    await sizeControl.waitFor({state:'attached'});
    assert.equal(await card.getAttribute('data-card-size'),'large');
    assert.equal(await sizeControl.locator('[data-card-size-option="large"]').getAttribute('aria-pressed'),'true');
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Verifies that a failed mission-template request does not block the rest of the dashboard.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Synthetic local origin. @returns {Promise<void>}
 */
async function checkFictionalMissionAssetFailure(browser, origin){
  const page = await browser.newPage({viewport:{width:390,height:820}});
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await page.route('**/*',route => {
    if (new URL(route.request().url()).pathname === '/assets/fictional-missions/scenes.svg') {
      return route.fulfill({status:404,body:''});
    }
    return serveDashboard(route,origin);
  });
  try {
    const missing = page.waitForResponse(response => response.status() === 404
      && new URL(response.url()).pathname === '/assets/fictional-missions/scenes.svg');
    await page.goto(origin + '/?topic=all&lang=de',{waitUntil:'domcontentloaded'});
    await missing;
    await page.locator('#jupiterSystem [data-jupiter-moon]').first().waitFor({state:'attached'});
    assert.equal(await page.locator('#card-fictional_missions').count(),0);
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Verifies the shared moon-system planets and schematic exoplanets at phone width.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Dashboard origin.
 * @returns {Promise<void>} Resolves when all artwork checks pass.
 */
async function checkMoonSystemArtwork(browser, origin){
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route, origin));
  try {
    await page.goto(origin + '/?topic=all&lang=de', {waitUntil:'domcontentloaded'});
    await page.locator('#exoplanetComparison circle.exoplanet-planet').first().waitFor({state:'attached'});
    /** Checks the actual disc, both ring layers and the independently rotating Moon. No parameters. @returns {object} Layout and phase results. */
    const details = await page.evaluate(() => {
      const rings = [];
      for (const key of ['saturn', 'uranus']) {
        const svg = document.querySelector('#solarSystem svg[data-body="' + key + '"]');
        const box = svg.viewBox.baseVal;
        // Chromium includes empty corners of rotated groups in getBBox().
        // Measure the ring paths themselves in the globe's viewBox coordinates.
        const paths = svg.querySelectorAll('.body-ring path');
        let fits = paths.length > 0;
        for (const path of paths) {
          const transform = svg.getScreenCTM().inverse().multiply(path.getScreenCTM());
          const length = path.getTotalLength();
          for (let step = 0; step <= 128; step++) {
            const point = path.getPointAtLength(length * step / 128).matrixTransform(transform);
            if (point.x < box.x || point.y < box.y || point.x > box.x + box.width || point.y > box.y + box.height) {
              fits = false;
              break;
            }
          }
        }
        rings.push({key, halves:svg.querySelectorAll('.body-ring').length, fits});
      }
      const art = window.PLANETENUHR_BODY_VISUALS;
      const moon = art.create('moon', {phase:.25});
      const shadow = moon.querySelector('[data-moon-shadow]');
      const terrain = moon.querySelector('[data-moon-surface]');
      const quarter = shadow.getAttribute('d');
      art.update(moon, {phase:.25, rotationAngle:90});
      const stable = shadow.getAttribute('d') === quarter && !terrain.contains(shadow);
      const rotation = terrain.getAttribute('transform');
      art.update(moon, {phase:.5});
      return {rings, stable, rotation, changed:shadow.getAttribute('d') !== quarter};
    });
    for (const ring of details.rings) {
      assert.equal(ring.halves, 2, ring.key);
      assert.ok(ring.fits, ring.key + ' rings remain inside the viewport');
    }
    assert.ok(details.stable && details.changed);
    assert.equal(details.rotation, 'rotate(90 64 64)');
    const artwork = await page.locator('#planetSystems .body-visual, #jupiterSystem .body-visual').evaluateAll(planets =>
      planets.map(planet => {
        const key = planet.dataset.body;
        const disc = planet.querySelector('[data-body-disc]');
        const solarDisc = document.querySelector('#solarSystem [data-body="' + key + '"] [data-body-disc]');
        const globe = disc.getBoundingClientRect();
        const diagram = planet.closest('.planet-system, .jupiter-system').getBoundingClientRect();
        return {
          key, width:globe.width,
          centered:Math.abs(globe.x + globe.width / 2 - diagram.x - diagram.width / 2) < .5
            && Math.abs(globe.y + globe.height / 2 - diagram.y - diagram.height / 2) < .5,
          matchingFill:getComputedStyle(disc).fill.includes('-' + key + '-ground')
            && getComputedStyle(disc).fill.replace(/#body-\d+-/, '#') === getComputedStyle(solarDisc).fill.replace(/#body-\d+-/, '#')
        };
      })
    );
    assert.equal(artwork.length,5);
    assert.deepEqual(artwork.map(planet => planet.key).sort(), ['jupiter','mars','neptune','saturn','uranus']);
    for (const planet of artwork) {
      let width = 26;
      if (planet.key === 'jupiter') width = 48;
      assert.ok(Math.abs(planet.width - width) < .5, planet.key + ' keeps its globe diameter');
      assert.ok(planet.centered, planet.key + ' stays centered in its moon orbits');
      assert.ok(planet.matchingFill, planet.key + ' uses the same artwork as the Solar System');
    }
    assert.equal(await page.locator('#exoplanetComparison .body-visual').count(),0);
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Checks the shared planet artwork, lighting and plot layers on a phone-sized dashboard.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} origin Dashboard origin.
 * @returns {Promise<void>} Resolves when the seasonal and phase diagrams pass.
 */
async function checkSharedGeometryArtwork(browser, origin){
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const errors = [];
  const templateRequests = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.endsWith('/celestial-bodies.html')) templateRequests.push(url);
  });
  await page.route('**/*', route => serveDashboard(route, origin));
  try {
    for (const [date, expectedTilt] of [['20260621',-1],['20261221',1]]) {
      templateRequests.length = 0;
      // Finish the local feed before another navigation can abort it in WebKit.
      const [feed] = await Promise.all([
        page.waitForResponse(origin + '/assets/rocket-launches/week.json'),
        page.goto(origin + '/?topic=all&lang=de&date=' + date + '&place=berlin', {waitUntil:'domcontentloaded'})
      ]);
      assert.equal(feed.status(), 200);
      assert.equal(await feed.finished(), null);
      await page.locator('#innerPhasesPanel [data-phase-night]').last().waitFor({state:'attached'});
      const result = await page.evaluate(() => {
        const season = document.querySelector('#seasonMap > svg');
        const seasonEarths = season.querySelectorAll('.body-visual[data-body="earth"]');
        const satellite = document.querySelector('#satelliteMap > svg');
        const lagrange = document.querySelector('#lagrangeMap > svg');
        const lagrangeEarth = lagrange.querySelector('.body-visual[data-body="earth"]');
        const [orbitalEarth, tiltedEarth] = seasonEarths;
        const inset = season.querySelector('.season-axis');
        const orbit = season.querySelector('.season-orbit');
        const orbitalDisc = orbitalEarth.querySelector('[data-body-disc]');
        const orbitalBounds = orbitalDisc.getBoundingClientRect();
        const orbitBounds = orbit.getBoundingClientRect();
        const orbitalTransform = orbitalEarth.querySelector('[data-earth-shadow]').getScreenCTM();
        const orbitX = orbitalBounds.x + orbitalBounds.width / 2 - orbitBounds.x - orbitBounds.width / 2;
        const orbitY = orbitalBounds.y + orbitalBounds.height / 2 - orbitBounds.y - orbitBounds.height / 2;
        const tiltTransform = tiltedEarth.querySelector('[data-earth-shadow]').getScreenCTM();
        const satelliteOrbits = satellite.querySelectorAll('ellipse');
        const satelliteLabels = satellite.querySelectorAll('.spacecraft-label');
        return {
          seasonEarths:seasonEarths.length,
          orbitNightAwayFromSun:orbitalTransform.a * orbitX + orbitalTransform.b * orbitY > 0,
          insetNightToRight:tiltTransform.a > 0 && Math.abs(tiltTransform.b) < .001,
          insetTilt:Math.sign(Number(inset.getAttribute('x2')) - 18),
          insetClearOfOrbit:tiltedEarth.getBoundingClientRect().top > orbitBounds.bottom,
          satelliteEarth:satellite.querySelectorAll('.body-visual[data-body="earth"]').length,
          satelliteOrbits:satelliteOrbits.length,
          satelliteLabels:satelliteLabels.length,
          satelliteLabelsAboveOrbits:Boolean(satelliteOrbits[0].compareDocumentPosition(satelliteLabels[0]) & Node.DOCUMENT_POSITION_FOLLOWING),
          satelliteShadowHidden:getComputedStyle(satellite.querySelector('[data-earth-shadow]')).display === 'none',
          lagrangeEarth:Boolean(lagrangeEarth),
          lagrangePoints:lagrange.querySelectorAll('.lagrange-point').length,
          phasePlanets:Array.from(document.querySelectorAll('#innerPhasesPanel .body-visual'), node => node.dataset.body),
          phaseErrors:Array.from(document.querySelectorAll('#innerPhasesPanel [data-phase-night]'), night => {
            const shown = parseFloat(night.closest('.planet-phase-card').querySelector('[data-phase-illum-value]').textContent);
            let nightSamples = 0;
            for (let x = 10.25; x < 86; x += .5) {
              if (night.isPointInFill(new DOMPoint(x, 48))) nightSamples++;
            }
            return Math.abs(shown - (1 - nightSamples / 152) * 100);
          })
        };
      });
      assert.equal(result.seasonEarths,2);
      assert.ok(result.orbitNightAwayFromSun && result.insetNightToRight && result.insetClearOfOrbit);
      assert.equal(result.insetTilt,expectedTilt);
      assert.equal(result.satelliteEarth,1);
      assert.ok(result.satelliteOrbits > 0);
      assert.equal(result.satelliteLabels,result.satelliteOrbits);
      assert.ok(result.satelliteLabelsAboveOrbits && result.satelliteShadowHidden);
      assert.ok(result.lagrangeEarth);
      assert.equal(result.lagrangePoints,5);
      assert.deepEqual(result.phasePlanets,['mercury','venus']);
      assert.equal(result.phaseErrors.length,2);
      assert.ok(result.phaseErrors.every(error => error < 1));
      assert.equal(templateRequests.length,1);
      assert.equal(templateRequests[0].origin,origin);
      assert.equal(templateRequests[0].pathname,'/templates/celestial-bodies.html');
    }
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Verifies the launch card's map, grouped sites, countdown, and same-origin feed on a phone.
 * @param {import('playwright').Browser} browser Browser engine.
 * @param {string} url Dashboard origin. @returns {Promise<void>}
 */
async function checkRocketLaunches(browser,url){
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,timezoneId:'Europe/Berlin'});
  const errors = [];
  const externalRequests = [];
  let requests = 0;
  let outdated = false;
  page.on('pageerror', error => errors.push(error.message));
  const cape = {id:1,name:'Cape Canaveral',position:{latitude:28.56,longitude:-80.58}};
  const kourou = {id:2,name:'Kourou',position:{latitude:5.26,longitude:-52.79}};
  const addedVehicles = [
    ['Starship Block 2','starship'],['RFA One','rfa-one'],['Electron','electron'],['Neutron','neutron'],
    ['Ariane 62 Block 2','ariane-62'],['Ariane 64 Block 2','ariane-64'],
    ['Falcon Heavy','falcon-heavy'],['New Glenn','new-glenn']
  ];
  const snapshot = {
    schemaVersion:1, source:'Launch Library 2 · The Space Devs', fetchedAt:'2026-11-29T05:00:00Z',
    until:'2026-12-06T05:00:00Z',
    launches:[
      {id:'one',name:'Alpha',vehicle:'Falcon 9',precision:'Minute',net:'2026-11-29T11:00:00Z',
        countdownAt:'2026-11-29T11:00:00Z',window:null,site:cape,firstStages:[
          {flightNumber:6,serial:'B1111',attempt:true,method:'RTLS',site:'Landing Zone 40',
            position:{latitude:28.5634,longitude:-80.5753}},
          {flightNumber:3,serial:'B1112',attempt:true,method:'RTLS',site:'Landing Zone 2',
            position:{latitude:26.9,longitude:-80.545}}
        ]},
      {id:'two',name:'Beta',vehicle:'Ariane 6',precision:'Hour',net:'2026-11-30T10:00:00Z',
        countdownAt:null,window:{start:'2026-11-30T10:00:00Z',end:'2026-11-30T12:00:00Z'},site:kourou},
      {id:'three',name:'Gamma',vehicle:'Falcon 9',precision:'Day',net:'2026-12-02T00:00:00Z',
        countdownAt:null,window:null,site:cape,firstStages:[
          {flightNumber:null,serial:null,attempt:true,method:'ASDS',site:'Of Course I Still Love You',position:null}
        ]},
      {id:'four',name:'Unknown Payload',vehicle:'Kinetica 1',precision:'Day',net:'2026-12-03T00:00:00Z',
        countdownAt:null,window:null,site:{name:'Unknown Launch Site',position:null}},
      ...addedVehicles.map(([vehicle,key]) => ({
        id:key,name:vehicle,vehicle,precision:'Day',net:'2026-12-04T00:00:00Z',
        countdownAt:null,window:null,site:{name:null,position:null}
      }))
    ]
  };
  await page.route('**/*', route => {
    const address = new URL(route.request().url());
    if (address.origin !== url) externalRequests.push(address.hostname);
    if (address.origin === url && address.pathname === '/assets/rocket-launches/week.json') {
      requests++;
      if (outdated) return route.fulfill({status:503,body:''});
      return route.fulfill({json:snapshot});
    }
    return serveDashboard(route,url);
  });
  try {
    await page.clock.setFixedTime(new Date('2026-11-29T10:00:00Z'));
    await page.goto(url + '/?topic=all&lang=de&date=20260201&card=rocket_launches',{waitUntil:'domcontentloaded'});
    const card = page.locator('#card-rocket_launches');
    await card.locator('[data-launch-content]').waitFor();
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Alpha');
    assert.equal(await card.locator('[data-launch-clock]').textContent(),'01:00:00');
    assert.equal(await card.locator('.rocket-launch-pin').count(),2);
    assert.ok(await card.locator('.rocket-launch-map img').evaluate(image => image.complete && image.naturalWidth > 0));
    assert.equal(await card.locator('[data-launch-at-site] button').count(),2);
    const tiles = card.locator('[data-launch-sequence] button');
    assert.deepEqual(await tiles.locator('svg').evaluateAll(icons => icons.map(icon => icon.dataset.launchArt)),
      ['falcon-9','generic','falcon-9','kinetica-1',...addedVehicles.map(([,key]) => key)]);
    assert.ok(await tiles.locator('svg').evaluateAll(icons => icons.every(icon => {
      const bounds = icon.getBoundingClientRect();
      return icon.querySelector('path[d]') && bounds.width >= 24 && bounds.height >= 44;
    })));
    const unknownPayload = tiles.filter({hasText:'Unbekannte Nutzlast'});
    await unknownPayload.tap();
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Unbekannte Nutzlast');
    assert.equal(await card.locator('[data-launch-vehicle]').textContent(),'Kinetica 1 · Startplatz offen');
    await tiles.first().tap();
    const inset = card.locator('[data-recovery-map]');
    assert.ok(await inset.isVisible());
    assert.equal(await card.locator('[data-stage-flight]').first().textContent(),'6. Flug');
    assert.match(await card.locator('[data-stage-landing]').first().textContent(),/Landing Zone 40/);
    assert.equal(await inset.locator('[data-recovery-symbol="combined"]').count(),1);
    assert.equal(await inset.locator('[data-recovery-symbol="line"]').count(),1);
    await inset.locator('[data-recovery-land][d]').waitFor({state:'attached'});
    assert.ok(await inset.locator('[data-recovery-land]').evaluate(path => path.transform.baseVal.getItem(1).matrix.a < 8));
    assert.ok(await inset.evaluate(figure => figure.getBoundingClientRect().right <= figure.closest('section').getBoundingClientRect().right));
    await card.getByRole('button',{name:'Gamma',exact:true}).click();
    assert.equal(await card.locator('[data-launch-clock]').textContent(),'Uhrzeit offen');
    assert.equal(await card.locator('[data-stage-flight]').textContent(),'Flugnummer offen');
    assert.match(await card.locator('[data-stage-landing]').textContent(),/Of Course I Still Love You · Position auf See offen/);
    assert.ok(await inset.isHidden());
    await card.getByRole('button',{name:/Cape Canaveral · 2/}).tap();
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Gamma');
    assert.ok(await card.locator('[data-launch-site]').evaluate(title => title === title.ownerDocument.activeElement));
    await card.getByRole('button',{name:/Kourou · 1/}).click();
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Beta');
    assert.ok(await card.locator('[data-launch-site]').evaluate(title => title === title.ownerDocument.activeElement));
    assert.ok(await card.locator('[data-launch-recovery]').isHidden());
    assert.match(await card.locator('[data-launch-clock]').textContent(),/11:00.*13:00/);
    await card.locator('[data-launch-sequence] button').first().click();
    await page.clock.setFixedTime(new Date('2026-11-29T10:00:01Z'));
    await page.waitForFunction(() => document.querySelector('[data-launch-clock]')?.textContent === '00:59:59');
    assert.ok(await card.getByRole('link',{name:'Launch Library 2 · The Space Devs'}).isVisible());
    assert.ok(await page.locator('.about-card').getByRole('link',{name:'Launch Library 2 · The Space Devs'}).isVisible());
    assert.equal(requests,1);
    outdated = true;
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    const status = card.locator('[data-launch-status]');
    await status.waitFor({state:'visible'});
    assert.match(await status.textContent(),/Älterer Datenstand/);
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Alpha');
    outdated = false;
    await page.goto(url + '/?topic=all&lang=fr&date=20260201&card=rocket_launches',{waitUntil:'domcontentloaded'});
    await tiles.filter({hasText:'Charge utile inconnue'}).tap();
    assert.equal(await card.locator('[data-launch-name]').textContent(),'Charge utile inconnue');
    assert.equal(await card.locator('[data-launch-vehicle]').textContent(),'Kinetica 1 · Site à confirmer');
    assert.ok(!externalRequests.includes('ll.thespacedevs.com'));
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Verifies both eclipse diagrams at times inside and outside catalogued eclipses.
 * @param {import('playwright').Browser} browser Browser engine. @param {string} url Dashboard origin.
 * @returns {Promise<void>} Resolves when artwork and cast-shadow timing agree with the selected instant.
 */
async function checkMoonNodesArtwork(browser,url){
  const page = await browser.newPage({viewport:{width:390,height:844},timezoneId:'Europe/Berlin'});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => serveDashboard(route,url));
  try {
    const diagrams = page.locator('#moonNodesMap, #eclipseGeometryMap');
    const geometry = page.locator('#eclipseGeometryMap');
    const earths = diagrams.locator('.body-visual-scaled[data-body="earth"]');
    const moons = diagrams.locator('.body-visual-scaled[data-body="moon"]');
    const shadows = diagrams.locator('[data-eclipse-cast-shadow]');
    await page.goto(url + '/?topic=all&lang=de&date=20260812&time=1600&place=berlin&card=moon_nodes',{waitUntil:'domcontentloaded'});
    await moons.first().waitFor();
    assert.equal(await earths.count(),3);
    assert.equal(await moons.count(),3);
    assert.equal(await shadows.count(),0);
    assert.ok(await diagrams.locator('[data-earth-shadow]').evaluateAll(nodes => nodes.every(node => node.getAttribute('transform') === 'rotate(0 64 64)')));
    assert.ok(await diagrams.locator('[data-moon-shadow]').evaluateAll(nodes => nodes.every(node => {
      const matrix = node.getScreenCTM();
      return node.isPointInFill(new DOMPoint(90,64)) && !node.isPointInFill(new DOMPoint(38,64)) && matrix.a > 0;
    })));
    const ids = await diagrams.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id));
    assert.equal(new Set(ids).size,ids.length);
    await page.locator('#timeOfDaySlider').evaluate(slider => {
      slider.value = '1200';
      slider.dispatchEvent(new Event('input',{bubbles:true}));
    });
    await shadows.first().waitFor();
    assert.deepEqual(await shadows.evaluateAll(nodes => nodes.map(node => node.dataset.eclipseCastShadow)),['solar','solar','solar']);
    assert.equal(await geometry.locator('[data-eclipse-shadow-label]').textContent(),'Mondschatten');
    assert.match(await geometry.locator('[data-eclipse-cast-shadow]').getAttribute('d'),/^M 92 51\.5 L 160 /);
    assert.match(await page.locator('#eclipseGeometryStatus').textContent(),/Sonnenfinsternis im Gang/);
    await page.locator('#timeOfDaySlider').evaluate(slider => {
      slider.value = '1380';
      slider.dispatchEvent(new Event('input',{bubbles:true}));
    });
    assert.equal(await shadows.count(),0);
    await page.goto(url + '/?topic=all&lang=de&date=20260828&time=0600&place=berlin&card=moon_nodes',{waitUntil:'domcontentloaded'});
    await shadows.first().waitFor();
    assert.deepEqual(await shadows.evaluateAll(nodes => nodes.map(node => node.dataset.eclipseCastShadow)),['lunar','lunar','lunar']);
    assert.equal(await geometry.locator('[data-eclipse-shadow-label]').textContent(),'Erdschatten');
    assert.match(await geometry.locator('[data-eclipse-cast-shadow]').getAttribute('d'),/^M 160 47 L 228 /);
    assert.match(await page.locator('#eclipseGeometryStatus').textContent(),/Mondfinsternis im Gang/);
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

/** Exercises the short start view, mobile swipe strip, desktop sticky topics and dynamic card links.
 * @param {import('playwright').Browser} browser Browser engine. @param {string} origin Dashboard origin.
 * @returns {Promise<void>} Resolves after checking topic geometry, scrolling and anchor navigation.
 */
async function checkDashboardTopics(browser,origin){
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await page.route('**/*',route => serveDashboard(route,origin));
  /** Loads a topic view and waits for its local launch feed before the next navigation.
   * @param {string} address Dashboard URL. @returns {Promise<void>} Resolves after the feed is rendered.
   */
  async function openTopicPage(address){
    await page.goto(address,{waitUntil:'domcontentloaded'});
    await page.locator('[data-launch-fetched][datetime]').waitFor({state:'attached'});
  }
  const topics = page.locator('#dashboardTopics');
  const header = page.locator('.overlay-controls');
  const grid = page.locator('#dashboardGrid');
  try {
    await openTopicPage(origin + '/?lang=de&date=20260812&time=2000&place=berlin');
    await topics.getByRole('button',{name:'Alle Kacheln',pressed:true}).waitFor();
    assert.equal(await grid.locator('[data-dashboard-topic-hidden]').count(),0,'A normal visit starts with every dashboard card visible');
    assert.equal(new URL(page.url()).searchParams.has('topic'),false,'The all-cards default does not add a topic parameter');

    await openTopicPage(origin + '/?lang=de&topic=overview&date=20260812&time=2000&place=berlin');
    await topics.getByRole('button',{name:'Übersicht',pressed:true}).waitFor();
    assert.equal(await page.locator('#dashboardTopicToggle').count(),0);
    assert.ok(await topics.evaluate(bar => bar.parentElement.id === 'dashboardMobileTopicsHost' && !bar.closest('.overlay-controls')));
    assert.deepEqual((await grid.locator('.display-container:visible').evaluateAll(cards => cards.map(card => card.dataset.helpKey))).sort(),
      ['daily_highlights','earth_moon','milky_way','sky_calendar','solar_system','visibility']);
    const headerBox = await header.boundingBox();
    const topicsBox = await topics.boundingBox();
    assert.ok(topicsBox.y >= headerBox.y + headerBox.height && topicsBox.y < headerBox.y + headerBox.height + 24);
    assert.ok(await topics.evaluate(bar => bar.scrollWidth > bar.clientWidth && getComputedStyle(bar).overflowX === 'auto'));
    await page.waitForFunction(() => {
      const button = document.querySelector('#dashboardTopics button[aria-pressed="true"]');
      if (!button) return false;
      const style = getComputedStyle(button);
      return style.backgroundColor === 'rgb(36, 90, 224)' &&
        style.color === 'rgb(255, 255, 255)' &&
        button.getBoundingClientRect().height >= 44;
    });
    if (process.env.PLANETENUHR_TEST_SCREENSHOTS) {
      fs.mkdirSync(process.env.PLANETENUHR_TEST_SCREENSHOTS,{recursive:true});
      await page.screenshot({path:path.join(process.env.PLANETENUHR_TEST_SCREENSHOTS,'mobile-topics-overview-' + browser.browserType().name() + '.png')});
    }
    if (browser.browserType().name() === 'chromium') {
      const touch = await page.context().newCDPSession(page);
      const y = topicsBox.y + topicsBox.height / 2;
      await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:330,y}]});
      for (let x = 300; x >= 90; x -= 30) {
        await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});
      }
      await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await touch.detach();
    } else {
      await topics.hover();
      await page.mouse.wheel(340,0);
    }
    await page.waitForFunction(() => document.getElementById('dashboardTopics').scrollLeft > 50);
    assert.equal(await page.evaluate(() => window.scrollY),0,'horizontal interaction preserves page position');
    await topics.getByRole('button',{name:'Alle Kacheln'}).click();
    assert.equal(await grid.locator('[data-dashboard-topic-hidden]').count(),0);
    assert.ok(await topics.getByRole('button',{name:'Alle Kacheln',pressed:true}).evaluate(button => {
      const selected = button.getBoundingClientRect();
      const bar = button.parentElement.getBoundingClientRect();
      return selected.left >= bar.left && selected.right <= bar.right;
    }));
    await topics.getByRole('button',{name:'Himmel',exact:true}).click();
    assert.ok(await grid.locator('[data-help-key="constellation_year"]').isVisible());
    assert.ok(await grid.locator('[data-help-key="earth_moon"]').isHidden());
    assert.equal(new URL(page.url()).searchParams.get('topic'),'sky');
    await page.evaluate(() => window.scrollTo(0,600));
    await page.waitForFunction(() => document.getElementById('dashboardTopics').getBoundingClientRect().bottom < 0);
    assert.ok((await header.boundingBox()).y >= 0,'time controls remain sticky while the topic strip leaves the viewport');
    if (process.env.PLANETENUHR_TEST_SCREENSHOTS) {
      const directory = process.env.PLANETENUHR_TEST_SCREENSHOTS;
      fs.mkdirSync(directory,{recursive:true});
      await page.screenshot({path:path.join(directory,'mobile-topics-scrolled-' + browser.browserType().name() + '.png')});
    }
    await page.evaluate(() => window.scrollTo(0,0));
    await topics.getByRole('button',{name:'Übersicht'}).click();
    const meteors = grid.locator('#card-meteor_streams');
    assert.ok(await meteors.isHidden());
    await grid.locator('a[data-daily-target="meteor_streams"]').first().click();
    await meteors.waitFor();
    await page.waitForFunction(() => document.activeElement?.id === 'card-meteor_streams');
    await topics.getByRole('button',{name:'Himmel',pressed:true}).waitFor();
    await openTopicPage(origin + '/?lang=de&topic=sky&card=rocket_launches#card-rocket_launches');
    const rockets = grid.locator('#card-rocket_launches');
    await rockets.waitFor();
    await page.waitForFunction(() => {
      const bounds = document.getElementById('card-rocket_launches').getBoundingClientRect();
      return bounds.top >= 0 && bounds.top < window.innerHeight / 2;
    });
    await topics.getByRole('button',{name:'Raumfahrt',pressed:true}).waitFor();
    await page.evaluate(() => window.scrollTo(0,0));
    await topics.getByRole('button',{name:'Übersicht'}).click();
    assert.equal(new URL(page.url()).hash,'');
    assert.equal(new URL(page.url()).searchParams.has('card'),false);
    assert.equal(new URL(page.url()).searchParams.has('topic'),false);
    assert.ok(await rockets.isHidden());
    await openTopicPage(origin + '/?lang=de&extra=test#card-fictional_missions');
    await grid.locator('#card-fictional_missions').waitFor();
    await page.setViewportSize({width:1280,height:900});
    await topics.getByRole('button',{name:'Alle Kacheln',pressed:true}).waitFor();
    assert.ok(await grid.locator('#card-fictional_missions').isVisible());
    assert.ok(await topics.evaluate(bar => bar.closest('.overlay-controls') !== null));
    await openTopicPage(origin + '/?lang=de&topic=all&card=sky_calendar#skyCalendarCard');
    await page.waitForFunction(() => {
      const bounds = document.getElementById('skyCalendarCard').getBoundingClientRect();
      const controls = document.querySelector('.overlay-controls').getBoundingClientRect();
      return window.scrollY > 0 && bounds.top >= controls.bottom && bounds.top < window.innerHeight / 2;
    });
    for (const [language,width] of [['de',390],['fr',361],['en',320]]) {
      await page.setViewportSize({width,height:844});
      await openTopicPage(origin + '/?lang=' + language + '&topic=calendar&date=20261201&place=berlin');
      await topics.locator('[data-dashboard-topic="calendar"][aria-pressed="true"]').waitFor();
      assert.ok(await topics.evaluate(bar => {
        const bounds = bar.getBoundingClientRect();
        const active = bar.querySelector('[aria-pressed="true"]').getBoundingClientRect();
        return document.documentElement.scrollWidth <= window.innerWidth && active.left >= bounds.left && active.right <= bounds.right;
      }),language + ' selected topic fits without page overflow');
      assert.ok(await header.evaluate(node => {
        const date = document.createRange();
        date.selectNodeContents(node.querySelector('#controlDateReadoutMobile'));
        const actions = node.querySelector('.date-mobile-actions').getBoundingClientRect();
        const bounds = date.getBoundingClientRect();
        return bounds.right <= actions.left || bounds.bottom <= actions.top;
      }),language + ' date fits beside or above mobile controls');
      if (process.env.PLANETENUHR_TEST_SCREENSHOTS) {
        await page.screenshot({path:path.join(process.env.PLANETENUHR_TEST_SCREENSHOTS,'mobile-topics-' + language + '-' + browser.browserType().name() + '.png')});
      }
    }
    assert.deepEqual(errors,[]);
  } finally {
    await page.close();
  }
}

async function main(){
  const url = 'http://planetenuhr.test';
  const engines = (process.env.PLANETENUHR_TEST_BROWSERS || 'chromium').split(',');
  for (const engine of engines) {
    const options = {headless:true};
    if (engine === 'chromium' && process.env.PLANETENUHR_CHROMIUM_EXECUTABLE) {
      options.executablePath = process.env.PLANETENUHR_CHROMIUM_EXECUTABLE;
    }
    const browser = await playwright[engine].launch(options);
    try {
      await checkInitialViewport(browser,url);
      await checkDashboardTopics(browser,url);
      await checkRocketLaunches(browser,url);
      await checkMoonNodesArtwork(browser,url);
      await checkLocationUrlChoice(browser,url);
      console.log(engine + ': saved and shared location choices passed');
      console.log(engine + ': rocket launch feed, countdown and mobile map passed');
      await checkFictionalMissions(browser,url);
      console.log(engine + ': fictional missions passed');
      await checkFictionalMissionAssetFailure(browser,url);
      console.log(engine + ': dashboard survives an unavailable fictional mission asset');
      await checkCologneFullMoon(browser, url);
      console.log(engine + ': Cologne full Moon passed');
      await checkSpaceMissions(browser, url);
      console.log(engine + ': space missions passed');
      await checkMission3D(browser,url);
      console.log(engine + ': space-mission 3D controls passed');
      await checkPioneerMissions(browser,url);
      console.log(engine + ': Pioneer missions, flybys and plaque passed');
      await checkNewHorizons(browser,url);
      console.log(engine + ': New Horizons, local image and 3D flybys passed');
      await checkMoonSystemArtwork(browser,url);
      console.log(engine + ': shared moon-system planet graphics passed');
      await checkSharedGeometryArtwork(browser,url);
      console.log(engine + ': shared planet graphics for seasons, satellites, Lagrange points and phases passed');
      await checkMobileCardLinks(browser, url);
      console.log(engine + ': mobile card links passed');
      await checkExternalContentConsent(browser, url);
      console.log(engine + ': external content consent passed');
      await checkMonthlyConstellationEnlargement(browser, url);
      console.log(engine + ': complete monthly constellation enlargement passed');
      await checkConstellationFigures(browser, url);
      console.log(engine + ': monthly and annual constellation figures passed');
      await checkEnlargedConstellationNavigation(browser, url);
      console.log(engine + ': enlarged year clock navigation passed');
      await checkConstellationVisibilityProfiles(browser, url);
      console.log(engine + ': all 49 constellation profiles passed');
      await checkMobileMilkyWay(browser, url);
      console.log(engine + ': mobile Milky Way enlargement passed');
      await checkMobileConjunctionLabels(browser, url);
      console.log(engine + ': mobile conjunction labels passed');
      await checkMarsJupiterDates(browser, url);
      console.log(engine + ': Mars–Jupiter calendar and summary passed');
      await checkHorizonCalculation(browser, url);
      console.log(engine + ': horizon calculation passed');
      await checkRetrogradeCalculation(browser, url);
      console.log(engine + ': retrograde calculation passed');
      await checkOgPreview(browser, url);
      console.log(engine + ': SVG and JPEG social preview passed');
      await checkKnowledgeDiagrams(browser, url);
      console.log(engine + ': sky knowledge diagrams passed');
      await checkLifeKnowledge(browser, url);
      console.log(engine + ': life and SETI knowledge entries passed');
      await checkKnowledgeReadingLinks(browser, url);
      console.log(engine + ': all knowledge reading links passed');
      await checkCosmicHistoryIllustration(browser, url);
      console.log(engine + ': illustrated cosmic history passed');
      await checkMercuryObservingWindow(browser, url, {
        period:'Merkur am Abendhimmel', peak:'Merkur in größter östlicher Elongation',
        rangeLabel:'10.05.2027 – 03.06.2027', firstDate:'20270510', peakDate:'20270528',
        lastDate:'20270603', nextDate:'20270604', firstMonthDays:22, lastMonthDays:3
      });
      await checkMercuryObservingWindow(browser, url, {
        period:'Merkur am Morgenhimmel', peak:'Merkur in größter westlicher Elongation',
        rangeLabel:'29.10.2027 – 19.11.2027', firstDate:'20271029', peakDate:'20271104',
        lastDate:'20271119', nextDate:'20271120', firstMonthDays:3, lastMonthDays:19
      });
      console.log(engine + ': Mercury observing windows passed');
      for (const language of ['de','en','fr']) {
        for (const zone of ['UTC','Asia/Tokyo']) {
          await checkDashboard(browser, url, language, zone);
          console.log(engine + ': ' + language + '/' + zone + ' passed');
        }
      }
    } finally {
      await browser.close();
    }
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
