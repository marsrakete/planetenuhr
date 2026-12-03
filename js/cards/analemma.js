window.PLANETENUHR_ANALEMMA_CARD = (() => {
  'use strict';
  /** Creates the location-dependent analemma renderer from a shared dashboard context.
   * @param {object} options Document, yearly model, existing solar-visibility functions, SVG templates, day formatter, translations and summary writers.
   * @returns {object} Model or render operations; starts no timers or listeners.
   */
  function create(options){
    const document = options.document;

    /**
     * Formats signed minute values for compact summary display.
     * @param {number} minutes Signed minute value.
     * @returns {string} Localized minute label with sign.
     */
    function formatSignedMinutes(minutes){
      let prefix = '+';
      if (minutes < 0) {
        prefix = '−';
      }
      return prefix + Math.abs(minutes).toFixed(1) + ' min';
    }

    /** Converts a south-origin meridian angle to the corresponding SVG point.
     * @param {number} angle Angle in degrees.
     * @param {number} radius Distance from the observer in SVG units.
     * @returns {{x:number,y:number}} Point on the meridian.
     */
    function meridianPoint(angle, radius){
      const radians = angle * Math.PI / 180;
      return {x:160 + radius * Math.cos(radians),y:105 - radius * Math.sin(radians)};
    }

    /** Draws the shortest meridian arc between two reference directions.
     * @param {number} from Starting angle in degrees.
     * @param {number} to Ending angle in degrees.
     * @param {number} radius Arc radius in SVG units.
     * @returns {string} SVG arc path.
     */
    function meridianArc(from, to, radius){
      const start = meridianPoint(from, radius);
      const end = meridianPoint(to, radius);
      let sweep = 0;
      if (to < from) sweep = 1;
      return 'M ' + start.x + ' ' + start.y + ' A ' + radius + ' ' + radius + ' 0 0 ' + sweep + ' ' + end.x + ' ' + end.y;
    }

    /** Formats a model clock time rounded to the closest minute.
     * @param {number} minutes Minutes from midnight.
     * @returns {string} Time in HH:mm format.
     */
    function formatClock(minutes){
      const rounded = Math.round(minutes);
      return String(Math.floor(rounded / 60)).padStart(2, '0') + ':' + String(rounded % 60).padStart(2, '0');
    }

    /** Draws the stick and its shadow along level ground at the calculated solar altitude.
     * @param {SVGSVGElement} svg Shadow diagram cloned from the help template.
     * @param {number|null} shadowLength Calculated length in metres, or null without direct sunlight.
     * @returns {boolean} Whether the shadow extends past the drawn section.
     */
    function renderShadowDiagram(svg, shadowLength){
      const baseX = 52;
      const groundY = 80;
      const maxShadow = 224;
      let scale = 56;
      if (shadowLength > 0) {
        scale = Math.max(16, Math.min(scale, maxShadow / shadowLength));
      }
      const stickTop = groundY - scale;
      svg.querySelector('[data-analemma-stick]').setAttribute('d', 'M ' + baseX + ' ' + groundY + ' V ' + stickTop);
      svg.querySelector('text').setAttribute('y', stickTop + scale / 2);
      if (shadowLength === null) return false;

      const fullWidth = shadowLength * scale;
      const shadowWidth = Math.min(maxShadow, fullWidth);
      const tipX = baseX + shadowWidth;
      const cropped = shadowLength > maxShadow / 16;
      let rayEndY = groundY;
      if (cropped) rayEndY = stickTop + shadowWidth / shadowLength;
      svg.querySelector('[data-analemma-shadow-ray]').setAttribute('d',
        'M ' + baseX + ' ' + stickTop + ' L ' + tipX + ' ' + rayEndY);
      if (shadowWidth > 0) {
        svg.querySelector('[data-analemma-shadow-line]').setAttribute('d', 'M ' + baseX + ' ' + groundY + ' H ' + tipX);
      }
      if (cropped) {
        svg.querySelector('[data-analemma-shadow-more]').setAttribute('d', 'M 269 75 l 7 5 -7 5');
      } else if (shadowWidth >= 20) {
        const radius = Math.min(20, shadowWidth / 2);
        const angle = Math.atan2(scale, shadowWidth);
        const arcEndX = tipX - radius * Math.cos(angle);
        const arcEndY = groundY - radius * Math.sin(angle);
        svg.querySelector('[data-analemma-shadow-angle]').setAttribute('d',
          'M ' + (tipX - radius) + ' ' + groundY + ' A ' + radius + ' ' + radius + ' 0 0 1 ' + arcEndX + ' ' + arcEndY);
      }
      return cropped;
    }

    /** Draws the selected location's meridian, noon times and stick shadow in the help popup.
     * @param {HTMLElement} host Help section reserved for the diagram.
     * @param {object} context Selected date, location and language.
     * @returns {void}
     */
    function renderHelpDiagram(host, context){
      const t = options.getTranslations();
      const data = options.model.explain(context.date, context.location);
      const fragment = document.getElementById('analemmaHelpDiagramTemplate').content.cloneNode(true);
      const formatDegrees = new Intl.NumberFormat(context.language, {minimumFractionDigits:1, maximumFractionDigits:1});
      const formatMetres = new Intl.NumberFormat(context.language, {maximumFractionDigits:2});
      const dateLabel = new Intl.DateTimeFormat(context.language, {dateStyle:'long'}).format(context.date);
      const [meridian, timeline, shadow] = fragment.querySelectorAll('svg');
      const shadowCropped = renderShadowDiagram(shadow, data.shadowLength);
      let shadowLength = '—';
      let shadowStatus = '';
      if (data.shadowLength === null) {
        shadowStatus = t.analemma_help_shadow_unavailable;
      } else if (data.shadowLength > 0 && data.shadowLength < 0.01) {
        shadowLength = '< ' + formatMetres.format(0.01) + ' m';
      } else {
        shadowLength = formatMetres.format(data.shadowLength) + ' m';
      }
      if (shadowCropped) shadowStatus = t.analemma_help_shadow_cropped;
      const readouts = {
        context:context.location.name + ' · ' + dateLabel,
        declination:formatDegrees.format(data.declination) + '°',
        equatorAltitude:formatDegrees.format(data.equatorAltitude) + '°',
        meridianAltitude:formatDegrees.format(data.meridianAltitude) + '°',
        solar:formatClock(data.solar),
        mean:formatClock(data.mean),
        equation:formatSignedMinutes(data.equation),
        longitude:formatSignedMinutes(data.longitude),
        offset:formatSignedMinutes(data.offset),
        shadowAltitude:formatDegrees.format(data.altitudeDegrees) + '°',
        shadowLength,
        shadowStatus
      };
      fragment.querySelectorAll('[data-analemma-copy]').forEach(node => {
        node.textContent = t[node.dataset.analemmaCopy];
      });
      fragment.querySelectorAll('[data-analemma-readout]').forEach(node => {
        node.textContent = readouts[node.dataset.analemmaReadout];
      });
      meridian.setAttribute('aria-label', t.analemma_help_angles);
      timeline.setAttribute('aria-label', t.analemma_help_times);
      shadow.setAttribute('aria-label', t.analemma_help_shadow);
      const equator = meridianPoint(data.equatorAngle, 101);
      const sun = meridianPoint(data.sunAngle, 88);
      const equatorRay = meridian.querySelector('[data-analemma-ray="equator"]');
      const sunRay = meridian.querySelector('[data-analemma-ray="sun"]');
      equatorRay.setAttribute('x2', equator.x);
      equatorRay.setAttribute('y2', equator.y);
      sunRay.setAttribute('x2', sun.x);
      sunRay.setAttribute('y2', sun.y);
      const sunDot = meridian.querySelector('[data-analemma-sun]');
      sunDot.setAttribute('cx', sun.x);
      sunDot.setAttribute('cy', sun.y);
      let horizonAngle = 0;
      if (data.sunAngle > 90) horizonAngle = 180;
      meridian.querySelector('[data-analemma-arc="altitude"]').setAttribute('d', meridianArc(horizonAngle, data.sunAngle, 44));
      meridian.querySelector('[data-analemma-arc="declination"]').setAttribute('d', meridianArc(data.equatorAngle, data.sunAngle, 68));
      const earliest = Math.min(716,data.solar,data.mean);
      const latest = Math.max(724,data.solar,data.mean);
      const positions = {
        solar:24 + 272 * (data.solar - earliest) / (latest - earliest),
        clock:24 + 272 * (data.clock - earliest) / (latest - earliest),
        mean:24 + 272 * (data.mean - earliest) / (latest - earliest)
      };
      timeline.querySelector('[data-analemma-clock]').setAttribute('cx', positions.clock);
      timeline.querySelectorAll('[data-analemma-tick]').forEach(tick => {
        const x = positions[tick.dataset.analemmaTick];
        tick.setAttribute('x1', x);
        tick.setAttribute('x2', x);
      });
      timeline.querySelector('[data-analemma-interval="equation"]').setAttribute('d',
        'M ' + positions.solar + ' 52 v 6 M ' + positions.solar + ' 55 H ' + positions.mean + ' M ' + positions.mean + ' 52 v 6');
      timeline.querySelector('[data-analemma-interval="offset"]').setAttribute('d',
        'M ' + positions.solar + ' 63 v 6 M ' + positions.solar + ' 66 H ' + positions.clock + ' M ' + positions.clock + ' 63 v 6');
      host.replaceChildren(fragment);
    }

    /**
     * Renders a location-dependent analemma for 12:00 local clock time across
     * the selected year. The horizontal axis reflects clock-versus-solar time
     * offset while the vertical axis shows noon altitude for the selected place.
     * @param {object} context Shared dashboard context with date, location and language.
     * @returns {void}
     */
    function render(context){
      const date = context.date;
      const lang = context.language;
      const t = options.getTranslations();
      const target = document.getElementById('analemmaMap');
      const summary = document.getElementById('analemmaSummary');
      const location = context.location;
      if (!target || !summary || !location) {
        return;
      }

      const {year,samples,maxOffset,minAltitude,maxAltitude,selectedSample} = options.model.sampleYear(date, location);
      const width = 420;
      const height = 420;
      const left = 50;
      const right = 372;
      const top = 38;
      const bottom = 356;
      const verticalSpan = Math.max(20, maxAltitude - minAltitude);
      const horizontalSpan = Math.max(8, maxOffset);

      /** Projects a time offset onto the existing horizontal plot scale.
       * @param {number} offsetMinutes Offset in minutes. @returns {number} SVG x coordinate.
       */
      function plotX(offsetMinutes){
        const ratio = (offsetMinutes + horizontalSpan) / (horizontalSpan * 2);
        return left + ratio * (right - left);
      }

      /** Projects a solar altitude onto the existing vertical plot scale.
       * @param {number} altitudeDegrees Altitude in degrees. @returns {number} SVG y coordinate.
       */
      function plotY(altitudeDegrees){
        const ratio = (altitudeDegrees - minAltitude) / verticalSpan;
        return bottom - ratio * (bottom - top);
      }

      let path = '';
      samples.forEach((sample, index) => {
        const x = plotX(sample.offsetMinutes);
        const y = plotY(sample.altitudeDegrees);
        if (index === 0) {
          path = 'M ' + x.toFixed(2) + ' ' + y.toFixed(2);
        } else {
          path += ' L ' + x.toFixed(2) + ' ' + y.toFixed(2);
        }
      });

      target.textContent = '';

      const svg = options.createSvgElement('svg');
      svg.removeAttribute('xmlns');
      svg.setAttribute('viewBox', '0 0 420 420');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', t.analemma_aria || 'Analemma for the selected location');

      const frame = options.createSvgElement('rect');
      frame.setAttribute('x', left);
      frame.setAttribute('y', top);
      frame.setAttribute('width', right - left);
      frame.setAttribute('height', bottom - top);
      frame.setAttribute('rx', 18);
      frame.setAttribute('class', 'analemma-frame');
      svg.appendChild(frame);

      const noonAxis = options.createSvgElement('line');
      noonAxis.setAttribute('x1', plotX(0));
      noonAxis.setAttribute('y1', top);
      noonAxis.setAttribute('x2', plotX(0));
      noonAxis.setAttribute('y2', bottom);
      noonAxis.setAttribute('class', 'analemma-axis');
      svg.appendChild(noonAxis);

      const medianAltitude = (minAltitude + maxAltitude) / 2;
      const altitudeAxis = options.createSvgElement('line');
      altitudeAxis.setAttribute('x1', left);
      altitudeAxis.setAttribute('y1', plotY(medianAltitude));
      altitudeAxis.setAttribute('x2', right);
      altitudeAxis.setAttribute('y2', plotY(medianAltitude));
      altitudeAxis.setAttribute('class', 'analemma-axis');
      svg.appendChild(altitudeAxis);

      const curve = options.createSvgElement('path');
      curve.setAttribute('d', path);
      curve.setAttribute('class', 'analemma-curve');
      svg.appendChild(curve);

      for (let month = 0; month < 12; month += 1) {
        const monthDate = new Date(year, month, 1);
        const monthSample = samples[options.dayOfYearLocal(monthDate) - 1];
        const monthDot = options.createSvgElement('circle');
        monthDot.setAttribute('cx', plotX(monthSample.offsetMinutes));
        monthDot.setAttribute('cy', plotY(monthSample.altitudeDegrees));
        monthDot.setAttribute('r', 3.2);
        monthDot.setAttribute('class', 'analemma-month-dot');
        svg.appendChild(monthDot);

        const monthLabel = options.createSvgElement('text');
        monthLabel.setAttribute('x', plotX(monthSample.offsetMinutes));
        monthLabel.setAttribute('y', plotY(monthSample.altitudeDegrees) - 10);
        monthLabel.setAttribute('class', 'analemma-month-label');
        monthLabel.textContent = new Intl.DateTimeFormat(lang, { month:'short' }).format(monthDate).replace('.', '');
        svg.appendChild(monthLabel);
      }

      const selectedPoint = options.createSvgElement('circle');
      selectedPoint.setAttribute('cx', plotX(selectedSample.offsetMinutes));
      selectedPoint.setAttribute('cy', plotY(selectedSample.altitudeDegrees));
      selectedPoint.setAttribute('r', 5.2);
      selectedPoint.setAttribute('class', 'analemma-today');
      svg.appendChild(selectedPoint);

      const xLabel = options.createSvgElement('text');
      xLabel.setAttribute('x', (left + right) / 2);
      xLabel.setAttribute('y', 392);
      xLabel.setAttribute('class', 'analemma-axis-label');
      xLabel.textContent = t.analemma_x_axis || 'clock offset vs. solar noon';
      svg.appendChild(xLabel);

      const yLabel = options.createSvgElement('text');
      yLabel.setAttribute('x', 18);
      yLabel.setAttribute('y', (top + bottom) / 2);
      yLabel.setAttribute('transform', 'rotate(-90 18 ' + ((top + bottom) / 2) + ')');
      yLabel.setAttribute('class', 'analemma-axis-label');
      yLabel.textContent = t.analemma_y_axis || 'noon altitude';
      svg.appendChild(yLabel);

      target.appendChild(svg);

      summary.textContent = '';
      options.appendSummaryText(summary, t.analemma_summary || 'The analemma shows where the Sun would appear at the same civil clock time through the year. Here it is approximated for 12:00 at the selected location.');
      options.appendSummaryLine(summary, (t.analemma_location || 'Location') + ': ', location.name);
      options.appendSummaryLine(summary, (t.analemma_year || 'Year') + ': ', String(year));
      const metrics = {
        analemma_declination:options.solarVisibility.approximateSolarDeclinationDegrees(date).toFixed(1) + '°',
        analemma_eot:formatSignedMinutes(options.solarVisibility.approximateEquationOfTimeMinutes(date)),
        analemma_noon_offset:formatSignedMinutes(selectedSample.offsetMinutes),
        analemma_noon_altitude:selectedSample.altitudeDegrees.toFixed(1) + '°'
      };
      const metricTemplate = document.getElementById('analemmaMetricTemplate');
      for (const [key,value] of Object.entries(metrics)) {
        const metric = metricTemplate.content.cloneNode(true);
        metric.querySelector('[data-analemma-label]').textContent = t[key] + ':';
        metric.querySelector('[data-analemma-value]').textContent = value;
        metric.querySelector('[data-analemma-note]').textContent = t[key + '_note'];
        summary.appendChild(metric);
      }
      const openHelpDiagram = document.querySelector('.card-help.open [data-help-diagram="analemma"]');
      if (openHelpDiagram) renderHelpDiagram(openHelpDiagram,context);
    }

    return {render, formatSignedMinutes, renderHelpDiagram};
  }
  return {create};
})();
