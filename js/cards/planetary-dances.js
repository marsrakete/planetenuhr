window.PLANETENUHR_PLANETARY_DANCES_CARD = (() => {
  'use strict';

  /** Creates the interactive pair selector and its two synchronized orbit views.
   * @param {object} options Document, window, pair config, orbital model, artwork, translations and language.
   * @returns {{render:Function}} Controller for refreshing the view from dashboard date context.
   */
  function create(options){
    const document = options.document;
    const window = options.window;
    const configuration = options.configuration;
    const model = options.model;
    const planetPosition = options.planetPosition;
    const artwork = options.artwork;
    const getTranslations = options.getTranslations;
    const getLanguage = options.getLanguage;
    const pairSelect = document.querySelector('[data-dance-pair]');
    const range = document.querySelector('[data-dance-range]');
    const playButton = document.querySelector('[data-dance-play]');
    if (!pairSelect || !range || !playButton) return {render(){}};

    let activePair = configuration.pairs[0];
    let startDate = new Date();
    let samples = [];
    let timelineDurationDays = 0;
    let orbitTraceIndices = [];
    let renderedOrbitTraceCount = -1;
    let traceIntervalDays = 0;
    let relativeTrailWindowSamples = 0;
    let relativeScale = 1;
    let orbitalScale = 1;
    let playing = false;
    let frameId = 0;
    let lastFrameTime = 0;
    let elapsedFrameTime = 0;
    const stepDurationMs = 1000 / 60;
    const maximumTrailPoints = 3000;

    /** Finds the configured planetary pair for a select value.
     * @param {string} key Pair identifier.
     * @returns {object} Matching pair, or the first configured pair as fallback.
     */
    function pairByKey(key){
      const pair = configuration.pairs.find(candidate => candidate.key === key);
      if (pair) return pair;
      return configuration.pairs[0];
    }

    /** Resolves a localized planet name using the current translation pack.
     * @param {string} key Stable planet key.
     * @returns {string} Localized planet name or the stable key as fallback.
     */
    function planetName(key){
      const translations = getTranslations();
      return translations['planet_' + key] || key;
    }

    /** Adds a localized option by cloning the retained option template.
     * @param {object} pair Configured pair to expose in the selector.
     * @returns {void}
     */
    function addPairOption(pair){
      const template = document.getElementById('planetaryDancePairOptionTemplate');
      if (!template) return;
      const option = template.content.firstElementChild.cloneNode(true);
      option.value = pair.key;
      option.textContent = planetName(pair.a) + ' – ' + planetName(pair.b);
      pairSelect.appendChild(option);
    }

    /** Updates all translated controls, captions, and accessible graphic labels.
     * @returns {void}
     */
    function updateCopy(){
      const translations = getTranslations();
      const firstName = planetName(activePair.a);
      const secondName = planetName(activePair.b);
      document.getElementById('titlePlanetaryDances').textContent = translations.title_planetary_dances;
      document.querySelector('[data-dance-pair-label]').textContent = translations.dance_pair_label;
      document.querySelector('[data-dance-timeline-label]').textContent = translations.dance_timeline_label;
      document.querySelector('[data-dance-orbit-caption]').textContent = translations.dance_orbit_caption;
      document.querySelector('[data-dance-trace-interval]').textContent =
        translations.dance_trace_interval.replace('{days}', String(Math.round(traceIntervalDays)));
      document.querySelector('[data-dance-relative-caption]').textContent = translations.dance_relative_caption
        .replace('{planet}', firstName);
      document.querySelector('[data-dance-note]').textContent = translations.dance_note;
      document.querySelector('[data-dance-orbit]').setAttribute('aria-label',
        translations.dance_orbit_aria.replace('{a}', firstName).replace('{b}', secondName));
      document.querySelector('[data-dance-relative]').setAttribute('aria-label',
        translations.dance_relative_aria.replace('{a}', firstName).replace('{b}', secondName));
      pairSelect.setAttribute('aria-label', translations.dance_pair_label);
      range.setAttribute('aria-label', translations.dance_timeline_label);
      updatePlaybackCopy();
      pairSelect.querySelectorAll('option').forEach((option, index) => {
        const pair = configuration.pairs[index];
        if (pair) option.textContent = planetName(pair.a) + ' – ' + planetName(pair.b);
      });
    }

    /** Reflects playback state in the translated button label and pressed state.
     * @returns {void}
     */
    function updatePlaybackCopy(){
      const translations = getTranslations();
      playButton.textContent = playing ? translations.dance_pause : translations.dance_play;
      playButton.setAttribute('aria-pressed', String(playing));
    }

    /** Builds the orbital samples and scales for the active pair and duration.
     * @returns {void}
     */
    function rebuildTimeline(){
      timelineDurationDays = model.getDurationThroughYear(startDate,configuration.endYear,configuration.stepDays);
      samples = model.samplePair(activePair.a, activePair.b, startDate,
        timelineDurationDays, configuration.stepDays, planetPosition);
      let maximumRelativeDistance = 0;
      samples.forEach(sample => {
        maximumRelativeDistance = Math.max(maximumRelativeDistance, Math.hypot(sample.relative.x, sample.relative.y));
      });
      if (maximumRelativeDistance <= 0) maximumRelativeDistance = 1;
      relativeScale = 82 / maximumRelativeDistance;
      const firstPlanet = options.planets.find(planet => planet.key === activePair.a);
      const secondPlanet = options.planets.find(planet => planet.key === activePair.b);
      const largestOrbit = Math.max(firstPlanet.a[0], secondPlanet.a[0]);
      orbitalScale = 100 / largestOrbit;
      traceIntervalDays = model.getTraceIntervalDays(firstPlanet, secondPlanet,
        timelineDurationDays, configuration.traceSamplesPerSynodicCycle, configuration.maximumOrbitTraces);
      const synodicPeriods = getRelativeTrailSynodicPeriods(activePair);
      relativeTrailWindowSamples = Math.ceil(model.getSynodicPeriodDays(firstPlanet,secondPlanet)
        * synodicPeriods / configuration.stepDays);
      orbitTraceIndices = buildOrbitTraceIndices(traceIntervalDays);
      renderedOrbitTraceCount = -1;
      range.min = '0';
      range.max = String(timelineDurationDays);
      range.step = String(configuration.stepDays);
      range.value = '0';
      document.querySelector('[data-orbit-a]').setAttribute('r', String(firstPlanet.a[0] * orbitalScale));
      document.querySelector('[data-orbit-b]').setAttribute('r', String(secondPlanet.a[0] * orbitalScale));
      document.querySelector('[data-orbit-traces]').replaceChildren();
      document.querySelector('[data-orbit-connection]').setAttribute('opacity','1');
      document.querySelector('[data-relative-trail]').setAttribute('d', '');
      updateCopy();
      renderAtDay(0);
    }

    /** Selects a longer relative-trail window for pairs containing Jupiter or Saturn.
     * @param {object} pair Active planet pair with stable a and b keys.
     * @returns {number} Number of synodic periods to display, or 0 for an invalid pair.
     */
    function getRelativeTrailSynodicPeriods(pair){
      if (!pair || typeof pair.a !== 'string' || typeof pair.b !== 'string') return 0;
      if (pair.a === 'jupiter' || pair.b === 'jupiter' || pair.a === 'saturn' || pair.b === 'saturn') {
        return configuration.relativeTrailGiantSynodicPeriods;
      }
      return configuration.relativeTrailSynodicPeriods;
    }

    /** Selects historical connection samples at the configured interval.
     * @param {number} intervalDays Days between retained connector lines.
     * @returns {number[]} Sample indices for the selected timeline.
     */
    function buildOrbitTraceIndices(intervalDays){
      const indices = [];
      if (!Number.isFinite(intervalDays) || intervalDays <= 0) return indices;
      let nextTraceDay = intervalDays;
      for (let index = 0; index < samples.length - 1; index += 1) {
        if (samples[index].elapsedDays < nextTraceDay) continue;
        indices.push(index);
        nextTraceDay += intervalDays;
      }
      return indices;
    }

    /** Moves both planet pairs and refreshes the date readout for one simulated day.
     * @param {number} elapsedDays Elapsed simulated days from the selected start date.
     * @returns {void}
     */
    function renderAtDay(elapsedDays){
      if (samples.length === 0) return;
      const sampleIndex = Math.min(samples.length - 1, Math.round(elapsedDays / configuration.stepDays));
      const sample = samples[sampleIndex];
      const orbitCenter = {x:180,y:120};
      const firstOrbit = toOrbitPoint(sample.first, orbitCenter);
      const secondOrbit = toOrbitPoint(sample.second, orbitCenter);
      const relativePoint = {
        x:180 + sample.relative.x * relativeScale,
        y:120 - sample.relative.y * relativeScale
      };

      setMarker('[data-orbit-marker-a]', firstOrbit, activePair.a, 9);
      setMarker('[data-orbit-marker-b]', secondOrbit, activePair.b, 9);
      setMarker('[data-relative-marker-a]', orbitCenter, activePair.a, 11);
      setMarker('[data-relative-marker-b]', relativePoint, activePair.b, 11);
      setLine('[data-orbit-connection]', firstOrbit, secondOrbit);
      updateOrbitTraceLines(sampleIndex);
      setLine('[data-relative-connection]', orbitCenter, relativePoint);
      setLabel('[data-orbit-label-a]', planetName(activePair.a), firstOrbit, 10);
      setLabel('[data-orbit-label-b]', planetName(activePair.b), secondOrbit, 10);
      setLabel('[data-relative-label-a]', planetName(activePair.a), orbitCenter, 11);
      setLabel('[data-relative-label-b]', planetName(activePair.b), relativePoint, 11);
      document.querySelector('[data-relative-trail]').setAttribute('d', buildRelativeTrail(sampleIndex));
      const dateOutput = document.querySelector('[data-dance-date]');
      const formatter = new Intl.DateTimeFormat(getLanguage(),{year:'numeric',month:'short',day:'numeric'});
      dateOutput.value = formatter.format(sample.date) + ' · +' + Math.round(sample.elapsedDays) + ' ' + getTranslations().dance_days;
      dateOutput.textContent = dateOutput.value;
      range.value = String(Math.round(sample.elapsedDays));
    }

    /** Rebuilds the visible historical connector lines up to the current sample.
     * @param {number} sampleIndex Index of the current sampled orbital position.
     * @returns {void}
     */
    function updateOrbitTraceLines(sampleIndex){
      let visibleCount = 0;
      while (visibleCount < orbitTraceIndices.length && orbitTraceIndices[visibleCount] < sampleIndex) {
        visibleCount += 1;
      }
      if (visibleCount === renderedOrbitTraceCount) return;

      const traceGroup = document.querySelector('[data-orbit-traces]');
      const template = document.getElementById('planetaryDanceOrbitTraceTemplate');
      if (!traceGroup || !template) return;
      traceGroup.replaceChildren();
      const visibleIndices = orbitTraceIndices.slice(0,visibleCount);
      visibleIndices.forEach((traceIndex, lineIndex) => {
        const line = template.content.querySelector('svg line').cloneNode(true);
        const sample = samples[traceIndex];
        const center = {x:180,y:120};
        const firstPoint = toOrbitPoint(sample.first,center);
        const secondPoint = toOrbitPoint(sample.second,center);
        setLineElement(line,firstPoint,secondPoint);
        const relativeAge = (lineIndex + 1) / visibleIndices.length;
        line.setAttribute('opacity',String(0.10 + relativeAge * 0.28));
        traceGroup.appendChild(line);
      });
      renderedOrbitTraceCount = visibleCount;
    }

    /** Builds the active relative trail through the exact sample shown by the moving marker.
     * @param {number} sampleIndex Index of the current sampled orbital position.
     * @returns {string} SVG path ending exactly at the current relative position.
     */
    function buildRelativeTrail(sampleIndex){
      const centerX = 180;
      const centerY = 120;
      const commands = [];
      const startIndex = Math.max(0,sampleIndex - relativeTrailWindowSamples);
      const sampleStride = Math.max(1, Math.ceil((sampleIndex - startIndex) / maximumTrailPoints));
      let lastDrawnIndex = -1;
      for (let index = startIndex; index <= sampleIndex; index += sampleStride) {
        const sample = samples[index];
        const x = centerX + sample.relative.x * relativeScale;
        const y = centerY - sample.relative.y * relativeScale;
        if (index === startIndex) commands.push('M' + x.toFixed(2) + ' ' + y.toFixed(2));
        else commands.push('L' + x.toFixed(2) + ' ' + y.toFixed(2));
        lastDrawnIndex = index;
      }
      if (lastDrawnIndex !== sampleIndex) {
        const sample = samples[sampleIndex];
        const x = centerX + sample.relative.x * relativeScale;
        const y = centerY - sample.relative.y * relativeScale;
        commands.push('L' + x.toFixed(2) + ' ' + y.toFixed(2));
      }
      return commands.join(' ');
    }

    /** Projects a heliocentric position into the compressed orbital overview.
     * @param {object} position Position in AU.
     * @param {{x:number,y:number}} center SVG plot center.
     * @returns {{x:number,y:number}} SVG point.
     */
    function toOrbitPoint(position, center){
      return {x:center.x + position.x * orbitalScale,y:center.y - position.y * orbitalScale};
    }

    /** Places one shared planet SVG at the requested coordinates and scale.
     * @param {string} selector SVG group selector.
     * @param {{x:number,y:number}} point SVG coordinates.
     * @param {string} bodyKey Planet artwork key.
     * @param {number} radius Marker radius in plot coordinates.
     * @returns {void}
     */
    function setMarker(selector, point, bodyKey, radius){
      const marker = document.querySelector(selector);
      marker.setAttribute('transform','translate(' + point.x + ' ' + point.y + ')');
      artwork.mountScaled(marker.querySelector('[data-body-visual]'),bodyKey,radius);
    }

    /** Updates a connection line between two SVG points.
     * @param {string} selector SVG line selector.
     * @param {{x:number,y:number}} from Start point.
     * @param {{x:number,y:number}} to End point.
     * @returns {void}
     */
    function setLine(selector, from, to){
      const line = document.querySelector(selector);
      setLineElement(line,from,to);
    }

    /** Sets the endpoints of an SVG line element.
     * @param {SVGLineElement} line Target line.
     * @param {{x:number,y:number}} from Start point.
     * @param {{x:number,y:number}} to End point.
     * @returns {void}
     */
    function setLineElement(line, from, to){
      if (!line) return;
      line.setAttribute('x1',String(from.x));
      line.setAttribute('y1',String(from.y));
      line.setAttribute('x2',String(to.x));
      line.setAttribute('y2',String(to.y));
    }

    /** Places a planet name beside its current marker.
     * @param {string} selector SVG text selector.
     * @param {string} value Localized planet name.
     * @param {{x:number,y:number}} point Planet marker position.
     * @param {number} offset Label offset in pixels.
     * @returns {void}
     */
    function setLabel(selector, value, point, offset){
      const label = document.querySelector(selector);
      label.textContent = value;
      label.setAttribute('x',String(point.x + offset));
      label.setAttribute('y',String(point.y - offset));
    }

    /** Advances the selected pair at a fixed two-day simulated step.
     * @param {number} timestamp Animation-frame timestamp.
     * @returns {void}
     */
    function advance(timestamp){
      if (!playing) return;
      if (lastFrameTime === 0) lastFrameTime = timestamp;
      let frameElapsed = timestamp - lastFrameTime;
      if (frameElapsed > 100) frameElapsed = 100;
      lastFrameTime = timestamp;
      elapsedFrameTime += frameElapsed;
      if (elapsedFrameTime >= stepDurationMs) {
        elapsedFrameTime = elapsedFrameTime % stepDurationMs;
        const nextDay = Number(range.value) + configuration.stepDays;
        if (nextDay >= timelineDurationDays) {
          renderAtDay(timelineDurationDays);
          stopPlayback();
          return;
        }
        renderAtDay(nextDay);
      }
      frameId = window.requestAnimationFrame(advance);
    }

    /** Stops playback and restores the play label.
     * @returns {void}
     */
    function stopPlayback(){
      playing = false;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameTime = 0;
      elapsedFrameTime = 0;
      updatePlaybackCopy();
    }

    /** Starts playback at the selected point, restarting after the end.
     * @returns {void}
     */
    function startPlayback(){
      if (Number(range.value) >= timelineDurationDays) renderAtDay(0);
      playing = true;
      updatePlaybackCopy();
      frameId = window.requestAnimationFrame(advance);
    }

    /** Switches between playback and pause in response to the control button.
     * @param {Event} event Click event from the playback button.
     * @returns {void}
     */
    function onPlaybackClick(event){
      event.preventDefault();
      if (playing) stopPlayback();
      else startPlayback();
    }

    /** Rebuilds the animation timeline after selecting a different pair.
     * @returns {void}
     */
    function onPairChange(){
      stopPlayback();
      activePair = pairByKey(pairSelect.value);
      rebuildTimeline();
    }

    /** Redraws the selected sample when the time slider is moved.
     * @returns {void}
     */
    function onRangeInput(){
      renderAtDay(Number(range.value));
    }

    /** Rebuilds translated labels and the sampled path for a dashboard refresh.
     * @param {object} context Dashboard context containing the shared date.
     * @returns {void}
     */
    function render(context){
      stopPlayback();
      startDate = context.date;
      rebuildTimeline();
    }

    configuration.pairs.forEach(addPairOption);
    pairSelect.value = activePair.key;
    pairSelect.addEventListener('change',onPairChange);
    range.addEventListener('input',onRangeInput);
    playButton.addEventListener('click',onPlaybackClick);
    rebuildTimeline();
    return {render};
  }

  return {create};
})();
