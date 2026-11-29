window.PLANETENUHR_ROCKET_LAUNCHES = (() => {
  'use strict';

  const refreshIntervalMs = 15 * 60_000;
  const staleAfterMs = 26 * 3600_000;
  const recoveryMapMinArtworkWidth = 46;
  const unannounced = new Set(['unknown','tbd','tba','to be determined','to be announced']);
  const unnamedSites = new Set(['unknown site','unknown launch site','unknown launch pad','unknown landing site']);
  const artworkByVehiclePrefix = new Map([
    ['falcon 9','falcon-9'],
    ['kinetica 1','kinetica-1'],
    ['lijian 1','kinetica-1'],
    ['kuaizhou 11','kuaizhou-11'],
    ['kz 11','kuaizhou-11'],
    ['starship','starship'],
    ['rfa one','rfa-one'],
    ['electron','electron'],
    ['neutron','neutron'],
    ['ariane 62','ariane-62'],
    ['ariane 64','ariane-64'],
    ['falcon heavy','falcon-heavy'],
    ['new glenn','new-glenn']
  ]);

  /** Resolves a feed vehicle name to a locally drawn launch illustration.
   * @param {string|null} vehicle Launch Library vehicle name. @returns {string} Template artwork key.
   */
  function artworkKey(vehicle) {
    const name = (vehicle || '').trim().toLowerCase().replace(/[-\s]+/g,' ');
    for (const [prefix,key] of artworkByVehiclePrefix) {
      if (name === prefix || name.startsWith(prefix + ' ')) return key;
    }
    return 'generic';
  }

  /** Identifies complete generic location labels from the feed.
   * @param {string|null} value Feed location name. @returns {boolean} Whether a proper name is available.
   */
  function hasNamedSite(value) {
    const name = (value || '').trim().toLowerCase();
    return Boolean(name) && !unannounced.has(name) && !unnamedSites.has(name);
  }

  /** Projects longitude and latitude onto the equirectangular map artwork.
   * @param {{latitude:number,longitude:number}} position Launch coordinates.
   * @returns {{x:number,y:number}} Map position in percent.
   */
  function mapPoint(position) {
    return {x:(40 + (position.longitude + 180) * 640 / 360) / 7.2,
      y:(20 + (90 - position.latitude) * 320 / 180) / 3.6};
  }

  /** Spreads nearby map buttons while retaining their geographic anchor points.
   * @param {{x:number,y:number}[]} points Map coordinates in percent.
   * @param {number} width Map width in CSS pixels. @param {number} height Map height in CSS pixels.
   * @returns {{x:number,y:number,anchorX:number,anchorY:number}[]} Pixel positions and true anchor points.
   */
  function mapPins(points,width,height) {
    const pinned = [];
    const offsets = [[0,0],[-44,0],[44,0],[0,-44],[0,44],[-44,-44],[44,-44],[-44,44],[44,44],
      [-88,0],[88,0],[0,-88],[0,88]];
    for (const point of points) {
      const anchorX = point.x * width / 100;
      const anchorY = point.y * height / 100;
      let best = {x:anchorX,y:anchorY,anchorX,anchorY};
      let largestGap = -1;
      for (const [dx,dy] of offsets) {
        const x = Math.max(22,Math.min(width - 22,anchorX + dx));
        const y = Math.max(22,Math.min(height - 22,anchorY + dy));
        const gap = Math.min(...pinned.map(other => Math.max(Math.abs(x - other.x),Math.abs(y - other.y))));
        if (gap > largestGap) {
          best = {x,y,anchorX,anchorY};
          largestGap = gap;
        }
        if (gap >= 44) break;
      }
      pinned.push(best);
    }
    return pinned;
  }

  /** Builds the card and starts the local data and countdown clocks.
   * @param {object} options Slot, feed adapter, locale, component text and layout callback.
   * @returns {Promise<HTMLElement|null>} Mounted dashboard card.
   */
  async function mount({slot,feed,language,copy,updateLayout}) {
    if (!slot) return null;
    const document = slot.ownerDocument;
    const view = document.defaultView;
    const response = await view.fetch(slot.dataset.templateUrl,{mode:'same-origin'});
    if (!response.ok) throw new Error('Rocket launch card template HTTP ' + response.status);
    const templates = document.createElement('template');
    templates.innerHTML = await response.text();
    const card = templates.content.querySelector('#rocketLaunchCardTemplate').content.firstElementChild.cloneNode(true);
    const feedUrl = slot.dataset.feedUrl;
    const content = card.querySelector('[data-launch-content]');
    const status = card.querySelector('[data-launch-status]');
    const fetched = card.querySelector('[data-launch-fetched]');
    const clock = card.querySelector('[data-launch-clock]');
    const selectedDate = card.querySelector('[data-launch-date]');
    const pins = card.querySelector('[data-launch-pins]');
    const sequence = card.querySelector('[data-launch-sequence]');
    const atSite = card.querySelector('[data-launch-at-site]');
    const siteDetails = card.querySelector('[data-launch-location]');
    const siteTitle = siteDetails.querySelector('[data-launch-site]');
    const recovery = card.querySelector('[data-launch-recovery]');
    const recoveryMap = recovery.querySelector('[data-recovery-map]');
    const recoveryLand = recoveryMap.querySelector('[data-recovery-land]');
    const worldMapUrl = card.querySelector('.rocket-launch-map img').getAttribute('src');
    const recoverySymbols = templates.content.querySelector('#rocketLaunchRecoverySymbolsTemplate').content;
    const recoveryMarkers = recoveryMap.querySelector('[data-recovery-markers]');
    const recoveryLines = recoveryMap.querySelector('[data-recovery-connections]');
    const stageList = recovery.querySelector('[data-launch-stages]');
    const stageTemplate = templates.content.querySelector('#rocketLaunchStageTemplate');
    const templatesByType = {
      pin:templates.content.querySelector('#rocketLaunchPinTemplate'),
      tile:templates.content.querySelector('#rocketLaunchTileTemplate'),
      artwork:templates.content.querySelector('#rocketLaunchArtworkTemplate').content,
      atSite:templates.content.querySelector('#rocketLaunchAtSiteTemplate')
    };
    const date = new Intl.DateTimeFormat(language,{weekday:'short',day:'numeric',month:'short'});
    const dateTime = new Intl.DateTimeFormat(language,{
      weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZoneName:'short'
    });
    const time = new Intl.DateTimeFormat(language,{hour:'2-digit',minute:'2-digit'});
    const timeRange = new Intl.DateTimeFormat(language,{
      day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'
    });
    let snapshot;
    let visible = [];
    let selected;
    let selectedSiteKey;
    let pending = false;
    let failed = false;
    let mapButtons = [];
    let launchesBySite = new Map();
    let worldOutlinePending = false;
    const tileButtons = new Map();

    /** Localizes a generic mission label while preserving provider-supplied names verbatim.
     * @param {object} launch Feed entry. @returns {string} Mission title.
     */
    function launchName(launch) {
      const prefix = launch.vehicle + ' | ';
      let label = launch.name;
      let vehiclePrefix = '';
      if (launch.vehicle && label.startsWith(prefix)) {
        vehiclePrefix = prefix;
        label = label.slice(prefix.length);
      }
      const key = label.trim().toLowerCase();
      if (key === 'unknown payload') return vehiclePrefix + copy.unknownPayload;
      if (key === 'unknown mission' || unannounced.has(key)) return vehiclePrefix + copy.unknownMission;
      return launch.name;
    }

    /** Localizes generic vehicle placeholders and keeps the original designation otherwise.
     * @param {string|null} vehicle Feed designation. @returns {string|null} Display name.
     */
    function vehicleName(vehicle) {
      const name = (vehicle || '').trim().toLowerCase();
      if (name === 'unknown vehicle' || name === 'unknown rocket' || unannounced.has(name)) return copy.unknownVehicle;
      return vehicle;
    }

    /** Returns the visible name for a launch site.
     * @param {object} launch Feed entry. @returns {string} Site name or localized fallback.
     */
    function siteName(launch) {
      if (hasNamedSite(launch.site.name)) return launch.site.name;
      if (hasNamedSite(launch.site.pad)) return launch.site.pad;
      return copy.unknownSite;
    }

    /** Groups distinct launch pads by their common spaceport.
     * @param {object} launch Feed entry. @returns {string} Group key.
     */
    function siteKey(launch) {
      return String(launch.site.id || launch.site.name || launch.site.pad || launch.id);
    }

    /** Checks whether a tentative start is known to the minute or second.
     * @param {object} launch Feed entry. @returns {boolean} Whether to show a tentative time.
     */
    function hasClockTime(launch) {
      return launch.precision === 'Minute' || launch.precision === 'Second';
    }

    /** Applies pixel placement and tethers to the map buttons.
     * @returns {void}
     */
    function positionMap() {
      const {width,height} = pins.getBoundingClientRect();
      if (!width || !height) return;
      const positions = mapPins(mapButtons.map(entry => entry.point),width,height);
      mapButtons.forEach(({button},index) => {
        const {x,y,anchorX,anchorY} = positions[index];
        button.style.left = x + 'px';
        button.style.top = y + 'px';
        button.style.setProperty('--rocket-tether-length',Math.hypot(anchorX - x,anchorY - y) + 'px');
        button.style.setProperty('--rocket-tether-angle',Math.atan2(anchorY - y,anchorX - x) + 'rad');
      });
    }

    /** Builds the chronological sequence and one map pin per mappable spaceport.
     * @returns {void}
     */
    function renderChoices() {
      sequence.replaceChildren();
      pins.replaceChildren();
      mapButtons = [];
      launchesBySite = new Map();
      tileButtons.clear();
      selectedSiteKey = undefined;
      for (const launch of visible) {
        const key = siteKey(launch);
        if (!launchesBySite.has(key)) launchesBySite.set(key,[]);
        launchesBySite.get(key).push(launch);
        const tile = templatesByType.tile.content.firstElementChild.cloneNode(true);
        const artwork = templatesByType.artwork.querySelector('[data-launch-art="' + artworkKey(launch.vehicle) + '"]');
        tile.querySelector('[data-launch-tile-art]').append(artwork.cloneNode(true));
        let when = copy.timeUnknown;
        if (launch.countdownAt) {
          when = time.format(new Date(launch.countdownAt));
        } else if (launch.window) {
          when = copy.window;
        } else if (hasClockTime(launch)) {
          when = copy.provisional.replace('{time}',time.format(new Date(launch.net)));
        }
        tile.querySelector('[data-launch-tile-time]').textContent = date.format(new Date(launch.net)) + ' · ' + when;
        tile.querySelector('[data-launch-tile-name]').textContent = launchName(launch);
        const fullSite = siteName(launch);
        const tileSite = tile.querySelector('[data-launch-tile-site]');
        tileSite.textContent = fullSite.split(',')[0];
        tileSite.title = fullSite;
        tile.addEventListener('click',() => select(launch,false));
        sequence.append(tile);
        tileButtons.set(launch.id,tile);
      }
      for (const [key,launches] of launchesBySite) {
        const mapped = launches.find(launch => launch.site.position);
        if (!mapped) continue;
        const button = templatesByType.pin.content.firstElementChild.cloneNode(true);
        button.setAttribute('aria-label',siteName(mapped) + ' · ' + siteCount(launches.length));
        button.title = siteName(mapped);
        if (launches.length > 1) button.firstElementChild.textContent = launches.length;
        button.addEventListener('click',() => selectFromMap(key,launches[0]));
        pins.append(button);
        mapButtons.push({key,button,point:mapPoint(mapped.site.position)});
      }
      positionMap();
    }

    /** Selects a spaceport and brings its details into view, including on repeat clicks.
     * @param {string} key Selected spaceport key. @param {object} firstLaunch First visible launch at the site. @returns {void}
     */
    function selectFromMap(key,firstLaunch) {
      let launch = firstLaunch;
      if (selected && siteKey(selected) === key) launch = selected;
      select(launch,true);
      siteDetails.scrollIntoView({block:'nearest',inline:'nearest'});
      siteTitle.focus({preventScroll:true});
    }

    /** Formats how many upcoming starts share a site.
     * @param {number} count Start count. @returns {string} Localized count.
     */
    function siteCount(count) {
      if (count === 1) return copy.oneStart;
      return copy.manyStarts.replace('{count}',count);
    }

    /** Updates the clock for a confirmed upcoming instant or a broader launch window.
     * @param {number} now UTC milliseconds. @returns {void}
     */
    function renderClock(now) {
      if (!selected) return;
      let label = copy.timeUnknown;
      const deadline = Date.parse(selected.countdownAt);
      if (Number.isFinite(deadline) && deadline >= now && selected === visible[0]) {
        const seconds = Math.ceil((deadline - now) / 1000);
        label = [Math.floor(seconds / 3600),Math.floor(seconds / 60) % 60,seconds % 60]
          .map(part => String(part).padStart(2,'0')).join(':');
      } else if (Number.isFinite(deadline) && deadline >= now) {
        label = time.format(new Date(deadline));
      } else if (selected.window) {
        label = timeRange.formatRange(new Date(selected.window.start),new Date(selected.window.end));
      } else if (hasClockTime(selected)) {
        label = copy.provisional.replace('{time}',time.format(new Date(selected.net)));
      }
      if (clock.textContent !== label) clock.textContent = label;
    }

    /** Returns a point in the coordinate system of the shared map artwork.
     * @param {object} position Geographic coordinates. @returns {{x:number,y:number}} Artwork coordinates.
     */
    function artworkPoint(position) {
      const point = mapPoint(position);
      return {x:point.x * 7.2,y:point.y * 3.6};
    }

    /** Places a symbol in the inset using its fixed drawing size.
     * @param {string} type Template symbol name. @param {{x:number,y:number}} point Inset position. @returns {void}
     */
    function placeRecoveryMarker(type,point) {
      const marker = recoverySymbols.querySelector('[data-recovery-symbol="' + type + '"]').cloneNode(true);
      marker.setAttribute('transform','translate(' + point.x + ' ' + point.y + ')');
      recoveryMarkers.append(marker);
    }

    /** Reuses the local overview coastline while keeping the inset stroke thin at any zoom.
     * @returns {Promise<void>} Resolves when the outline is available or the fetch fails.
     */
    async function loadWorldOutline() {
      if (worldOutlinePending || recoveryLand.hasAttribute('d')) return;
      worldOutlinePending = true;
      try {
        const response = await view.fetch(worldMapUrl,{mode:'same-origin'});
        if (!response.ok) return;
        const artwork = new view.DOMParser().parseFromString(await response.text(),'image/svg+xml');
        const outline = artwork.querySelector('path[fill]:not([fill="none"])')?.getAttribute('d');
        if (outline) recoveryLand.setAttribute('d',outline);
      } catch (error) {
        // The site markers remain usable if the local coastline is unavailable.
      } finally {
        worldOutlinePending = false;
      }
    }

    /** Fits the local map to the published sites and joins distinct markers.
     * @param {object|null} position Launch location. @param {object[]} stages First-stage records. @returns {void}
     */
    function renderRecoveryMap(position,stages) {
      const landings = stages.filter(stage => stage.position).map(stage => artworkPoint(stage.position));
      recoveryMap.hidden = !position || !landings.length;
      recoveryMarkers.replaceChildren();
      recoveryLines.replaceChildren();
      if (recoveryMap.hidden) return;

      const start = artworkPoint(position);
      const xs = [start.x,...landings.map(point => point.x)];
      const ys = [start.y,...landings.map(point => point.y)];
      const scale = Math.min(360 / recoveryMapMinArtworkWidth,300 / (Math.max(...xs) - Math.min(...xs)),
        108 / (Math.max(...ys) - Math.min(...ys)));
      const left = 180 - (Math.max(...xs) + Math.min(...xs)) * scale / 2;
      const top = 78 - (Math.max(...ys) + Math.min(...ys)) * scale / 2;
      recoveryLand.setAttribute('transform','translate(' + left + ' ' + top + ') scale(' + scale + ')');
      loadWorldOutline();
      const startPin = {x:left + start.x * scale,y:top + start.y * scale};
      const endPins = [];
      let combined = false;
      for (const landing of landings) {
        const point = {x:left + landing.x * scale,y:top + landing.y * scale};
        if (Math.hypot(point.x - startPin.x,point.y - startPin.y) < 14) {
          combined = true;
        } else if (!endPins.some(pin => Math.hypot(point.x - pin.x,point.y - pin.y) < 10)) {
          endPins.push(point);
          const line = recoverySymbols.querySelector('[data-recovery-symbol="line"]').cloneNode(true);
          line.setAttribute('x1',startPin.x);
          line.setAttribute('y1',startPin.y);
          line.setAttribute('x2',point.x);
          line.setAttribute('y2',point.y);
          recoveryLines.append(line);
          placeRecoveryMarker('end',point);
        }
      }
      if (combined) placeRecoveryMarker('combined',startPin);
      else placeRecoveryMarker('start',startPin);
      recoveryMap.querySelector('[data-recovery-start-key]').hidden = combined;
      recoveryMap.querySelector('[data-recovery-combined-key]').hidden = !combined;
      recoveryMap.querySelector('[data-recovery-end-key]').hidden = !endPins.length;
      recoveryMap.querySelector('[data-recovery-line-key]').hidden = !endPins.length;
    }

    /** Formats the planned location and distinguishes a missing offshore position.
     * @param {object} stage First-stage record. @returns {string} Localized landing status.
     */
    function stageLanding(stage) {
      if (stage.attempt === false) return copy.noLanding;
      let message = copy.unknownLanding;
      if (hasNamedSite(stage.site)) message = copy.landingAt.replace('{site}',stage.site);
      else if (stage.method === 'RTLS') message = copy.landReturn;
      else if (stage.method === 'ASDS') message = copy.shipLanding;
      if (stage.method === 'ASDS' && !stage.position) message += ' · ' + copy.unmappedLanding;
      return message;
    }

    /** Shows available first-stage details for the selected mission.
     * @param {object} launch Feed entry. @returns {void}
     */
    function renderRecovery(launch) {
      const stages = launch.firstStages || [];
      recovery.hidden = !stages.length;
      stageList.replaceChildren();
      if (recovery.hidden) return;
      const pad = recovery.querySelector('[data-launch-pad]');
      pad.hidden = !hasNamedSite(launch.site.pad);
      if (!pad.hidden) pad.textContent = copy.launchPad.replace('{pad}',launch.site.pad);
      stages.forEach((stage,index) => {
        const row = stageTemplate.content.firstElementChild.cloneNode(true);
        let name = copy.stage;
        if (stages.length > 1) name = copy.stageNumber.replace('{number}',index + 1);
        if (stage.serial) name += ' ' + stage.serial;
        let flight = copy.unknownFlight;
        if (stage.flightNumber) flight = copy.stageFlight.replace('{number}',stage.flightNumber);
        row.querySelector('[data-stage-name]').textContent = name;
        row.querySelector('[data-stage-flight]').textContent = flight;
        row.querySelector('[data-stage-landing]').textContent = stageLanding(stage);
        stageList.append(row);
      });
      renderRecoveryMap(launch.site.position,stages);
    }

    /** Highlights a mission and links its site, clock and sequence button.
     * @param {object} launch Visible feed entry. @param {boolean} reveal Whether to reveal the sequence button.
     * @returns {void}
     */
    function select(launch,reveal) {
      selected = launch;
      const key = siteKey(launch);
      const siteLaunches = launchesBySite.get(key);
      let selection = copy.selected;
      if (launch === visible[0]) selection = copy.next;
      card.querySelector('[data-launch-selection]').textContent = selection;
      card.querySelector('[data-launch-name]').textContent = launchName(launch);
      card.querySelector('[data-launch-vehicle]').textContent = [vehicleName(launch.vehicle),siteName(launch)].filter(Boolean).join(' · ');
      siteTitle.textContent = siteName(launch);
      card.querySelector('[data-launch-site-count]').textContent = siteCount(siteLaunches.length);
      renderRecovery(launch);
      selectedDate.dateTime = launch.net;
      selectedDate.textContent = date.format(new Date(launch.net));
      if (launch.countdownAt) selectedDate.textContent = dateTime.format(new Date(launch.countdownAt));
      if (selectedSiteKey !== key) {
        selectedSiteKey = key;
        atSite.replaceChildren();
        if (siteLaunches.length > 1) {
          for (const item of siteLaunches) {
            const button = templatesByType.atSite.content.firstElementChild.cloneNode(true);
            button.dataset.launchId = item.id;
            button.textContent = launchName(item);
            button.addEventListener('click',() => select(item,true));
            atSite.append(button);
          }
        }
      }
      for (const button of atSite.children) button.setAttribute('aria-pressed',String(button.dataset.launchId === launch.id));
      for (const item of mapButtons) item.button.setAttribute('aria-pressed',String(item.key === key));
      for (const [id,tile] of tileButtons) tile.setAttribute('aria-pressed',String(id === launch.id));
      if (reveal) {
        const tile = tileButtons.get(launch.id).getBoundingClientRect();
        const strip = sequence.getBoundingClientRect();
        if (tile.left < strip.left || tile.right > strip.right) sequence.scrollLeft += tile.left - strip.left;
      }
      renderClock(Date.now());
      updateLayout(card);
    }

    /** Ages the window against real time and refreshes the clock or list as needed.
     * @param {boolean} [rebuild=false] Snapshot changed since the last render.
     * @returns {void}
     */
    function render(rebuild = false) {
      const now = Date.now();
      const remaining = feed.upcoming(snapshot,now);
      if (rebuild || remaining.length !== visible.length) {
        visible = remaining;
        content.hidden = visible.length === 0;
        renderChoices();
        const target = visible.find(launch => launch.id === selected?.id) || visible[0];
        if (target) select(target,false);
        else selected = undefined;
        updateLayout(card);
      } else {
        renderClock(now);
      }
      let message = '';
      if (!snapshot) {
        message = copy.loading;
        if (failed) message = copy.unavailable;
      } else if (now >= Date.parse(snapshot.until)) {
        message = copy.expired;
      } else if (now - Date.parse(snapshot.fetchedAt) > staleAfterMs || failed) {
        message = copy.stale;
      } else if (!visible.length) {
        message = copy.empty;
      }
      if (status.textContent !== message) {
        status.textContent = message;
        updateLayout(card);
      }
    }

    /** Checks the local snapshot and retains the last valid in-memory copy on failure.
     * @returns {Promise<void>}
     */
    async function refresh() {
      if (pending) return;
      pending = true;
      let changed = false;
      try {
        const candidate = await feed.load(feedUrl,view.fetch.bind(view));
        if (!snapshot || Date.parse(candidate.fetchedAt) > Date.parse(snapshot.fetchedAt)) {
          snapshot = candidate;
          fetched.hidden = false;
          fetched.dateTime = snapshot.fetchedAt;
          fetched.textContent = copy.updated + ' · ' + dateTime.format(new Date(snapshot.fetchedAt));
          changed = true;
        }
        failed = false;
      } catch (error) {
        failed = true;
      } finally {
        pending = false;
      }
      render(changed);
    }

    for (const node of card.querySelectorAll('[data-launch-copy]')) node.textContent = copy[node.dataset.launchCopy];
    for (const node of card.querySelectorAll('[data-launch-aria]')) node.setAttribute('aria-label',copy[node.dataset.launchAria]);
    slot.replaceWith(card);
    render();
    const observer = new view.ResizeObserver(positionMap);
    observer.observe(pins);
    view.setInterval(() => render(),1000);
    view.setInterval(refresh,refreshIntervalMs);
    document.addEventListener('visibilitychange',() => {
      if (!document.hidden) refresh();
    });
    refresh();
    return card;
  }

  return {mount,mapPoint,mapPins};
})();
