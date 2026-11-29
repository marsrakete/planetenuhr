window.PLANETENUHR_ROCKET_LAUNCHES = (() => {
  'use strict';

  const refreshIntervalMs = 15 * 60_000;
  const staleAfterMs = 26 * 3600_000;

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
    const templatesByType = {
      pin:templates.content.querySelector('#rocketLaunchPinTemplate'),
      tile:templates.content.querySelector('#rocketLaunchTileTemplate'),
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
    const tileButtons = new Map();

    /** Returns the visible name for a launch site.
     * @param {object} launch Feed entry. @returns {string} Site name or localized fallback.
     */
    function siteName(launch) {
      return launch.site.name || launch.site.pad || copy.unknownSite;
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
        let when = copy.timeUnknown;
        if (launch.countdownAt) {
          when = time.format(new Date(launch.countdownAt));
        } else if (launch.window) {
          when = copy.window;
        } else if (hasClockTime(launch)) {
          when = copy.provisional.replace('{time}',time.format(new Date(launch.net)));
        }
        tile.querySelector('[data-launch-tile-time]').textContent = date.format(new Date(launch.net)) + ' · ' + when;
        tile.querySelector('[data-launch-tile-name]').textContent = launch.name;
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
        button.addEventListener('click',() => {
          if (siteKey(selected) !== key) select(launches[0],true);
        });
        pins.append(button);
        mapButtons.push({key,button,point:mapPoint(mapped.site.position)});
      }
      positionMap();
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
      card.querySelector('[data-launch-name]').textContent = launch.name;
      card.querySelector('[data-launch-vehicle]').textContent = [launch.vehicle,siteName(launch)].filter(Boolean).join(' · ');
      card.querySelector('[data-launch-site]').textContent = siteName(launch);
      card.querySelector('[data-launch-site-count]').textContent = siteCount(siteLaunches.length);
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
            button.textContent = item.name;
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
