window.PLANETENUHR_LAGRANGE_CARD = (() => {
  'use strict';
  const trojans = ['(706765) Ushas (2010 TK₇)', '2020 XL₅'];

  /**
   * Builds a short SVG arc in the counterclockwise direction.
   * @param {object} arc Radius and SVG coordinates for the start and end.
   * @returns {string} SVG path data.
   */
  function counterclockwiseArc({radius,start,end}){
    return 'M ' + start.x + ' ' + start.y + ' A ' + radius + ' ' + radius + ' 0 0 0 ' + end.x + ' ' + end.y;
  }
  /** Creates the Sun-Earth Lagrange-point renderer from the shared date and schematic model.
   * @param {object} options Document, schematic model, SVG template factory, shared body artwork, translations and summary writers.
   * @returns {object} Model or render operations; starts no timers or listeners.
   */
  function create(options){
    const document = options.document;

    /**
     * Renders a schematic Sun-Earth Lagrange-point card for the selected date.
     * The Earth's orbital phase follows the shared date control while the
     * Sun-Earth geometry itself remains didactic rather than strictly to scale.
     * @param {object} context Shared dashboard context with date, location and language.
     * @returns {void}
     */
    function render(context){
      const date = context.date;
      const t = options.getTranslations();
      const target = document.getElementById('lagrangeMap');
      const summary = document.getElementById('lagrangeSummary');
      if (!target || !summary) {
        return;
      }

      const {size,center,orbitRadius,earthPoint,l1Point,l2Point,l3Point,l4Point,l5Point,directionX,directionY,
        angleArc,orbitArrow,trojanGroup,l4Label} = options.model.calculateScene(date);
      const normalX = -directionY;
      const normalY = directionX;

      target.textContent = '';

      const svg = options.createSvgElement('svg');
      svg.removeAttribute('xmlns');
      svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', t.lagrange_aria || 'Sun-Earth Lagrange points');

      const orbit = options.createSvgElement('circle');
      orbit.setAttribute('cx', center);
      orbit.setAttribute('cy', center);
      orbit.setAttribute('r', orbitRadius);
      orbit.setAttribute('class', 'lagrange-orbit');
      svg.appendChild(orbit);

      const triangleA = options.createSvgElement('line');
      triangleA.setAttribute('x1', center);
      triangleA.setAttribute('y1', center);
      triangleA.setAttribute('x2', l4Point.x);
      triangleA.setAttribute('y2', l4Point.y);
      triangleA.setAttribute('class', 'lagrange-guide');
      svg.appendChild(triangleA);

      const triangleB = options.createSvgElement('line');
      triangleB.setAttribute('x1', earthPoint.x);
      triangleB.setAttribute('y1', earthPoint.y);
      triangleB.setAttribute('x2', l4Point.x);
      triangleB.setAttribute('y2', l4Point.y);
      triangleB.setAttribute('class', 'lagrange-guide');
      svg.appendChild(triangleB);

      const triangleC = options.createSvgElement('line');
      triangleC.setAttribute('x1', center);
      triangleC.setAttribute('y1', center);
      triangleC.setAttribute('x2', l5Point.x);
      triangleC.setAttribute('y2', l5Point.y);
      triangleC.setAttribute('class', 'lagrange-guide');
      svg.appendChild(triangleC);

      const triangleD = options.createSvgElement('line');
      triangleD.setAttribute('x1', earthPoint.x);
      triangleD.setAttribute('y1', earthPoint.y);
      triangleD.setAttribute('x2', l5Point.x);
      triangleD.setAttribute('y2', l5Point.y);
      triangleD.setAttribute('class', 'lagrange-guide');
      svg.appendChild(triangleD);

      const annotations = document.getElementById('lagrangeAnnotationsTemplate').content
        .querySelector('.lagrange-annotations').cloneNode(true);
      const earthRay = annotations.querySelector('.lagrange-earth-ray');
      earthRay.setAttribute('x1', center);
      earthRay.setAttribute('y1', center);
      earthRay.setAttribute('x2', earthPoint.x);
      earthRay.setAttribute('y2', earthPoint.y);
      annotations.querySelector('.lagrange-orbit-arrow').setAttribute('d', counterclockwiseArc(orbitArrow));
      annotations.querySelector('.lagrange-angle-arc').setAttribute('d', counterclockwiseArc(angleArc));
      const angleLabel = annotations.querySelector('.lagrange-angle-label');
      angleLabel.setAttribute('x', angleArc.label.x);
      angleLabel.setAttribute('y', angleArc.label.y);
      const trojanMarkers = annotations.querySelector('.lagrange-trojans');
      trojanMarkers.setAttribute('transform', 'translate(' + trojanGroup.x + ' ' + trojanGroup.y + ')');
      trojanMarkers.querySelectorAll('title').forEach((title,index) => {
        title.textContent = trojans[index];
      });
      svg.appendChild(annotations);

      const sun = options.createSvgElement('circle');
      sun.setAttribute('cx', center);
      sun.setAttribute('cy', center);
      sun.setAttribute('r', 20);
      sun.setAttribute('class', 'lagrange-sun');
      svg.appendChild(sun);

      const earth = options.createSvgElement('g');
      earth.setAttribute('transform', 'translate(' + earthPoint.x + ' ' + earthPoint.y + ')');
      const globe = options.createSvgElement('g');
      const shadowAngle = Math.atan2(directionY, directionX) * 180 / Math.PI;
      options.artwork.mountScaled(globe, 'earth', 10, {shadowAngle});
      earth.appendChild(globe);
      svg.appendChild(earth);

      const jwst = options.createSvgElement('circle');
      jwst.setAttribute('cx', l2Point.x + directionX * 12);
      jwst.setAttribute('cy', l2Point.y + directionY * 12);
      jwst.setAttribute('r', 4);
      jwst.setAttribute('class', 'lagrange-jwst');
      svg.appendChild(jwst);

      const points = [
        { label:'L1', point:l1Point },
        { label:'L2', point:l2Point },
        { label:'L3', point:l3Point },
        { label:'L4', point:l4Point },
        { label:'L5', point:l5Point }
      ];

      points.forEach(entry => {
        const marker = options.createSvgElement('circle');
        marker.setAttribute('cx', entry.point.x);
        marker.setAttribute('cy', entry.point.y);
        marker.setAttribute('r', 6);
        marker.setAttribute('class', 'lagrange-point');
        svg.appendChild(marker);

        const label = options.createSvgElement('text');
        if (entry.label === 'L1' || entry.label === 'L2') {
          label.setAttribute('x', entry.point.x + normalX * 18);
          label.setAttribute('y', entry.point.y + normalY * 18);
          label.setAttribute('dominant-baseline', 'central');
        } else if (entry.label === 'L4') {
          label.setAttribute('x', l4Label.x);
          label.setAttribute('y', l4Label.y);
          label.setAttribute('dominant-baseline', 'central');
        } else {
          label.setAttribute('x', entry.point.x);
          label.setAttribute('y', entry.point.y - 12);
        }
        label.setAttribute('class', 'lagrange-label');
        label.textContent = entry.label;
        svg.appendChild(label);
      });

      const sunLabel = options.createSvgElement('text');
      sunLabel.setAttribute('x', center);
      sunLabel.setAttribute('y', center + 38);
      sunLabel.setAttribute('class', 'lagrange-label');
      sunLabel.textContent = t.eclipse_sun || 'Sun';
      svg.appendChild(sunLabel);

      const earthLabel = options.createSvgElement('text');
      earthLabel.setAttribute('x', earthPoint.x - normalX * 22);
      earthLabel.setAttribute('y', earthPoint.y - normalY * 22);
      earthLabel.setAttribute('dominant-baseline', 'central');
      earthLabel.setAttribute('class', 'lagrange-label');
      earthLabel.textContent = t.planet_earth || 'Earth';
      svg.appendChild(earthLabel);

      const jwstLabel = options.createSvgElement('text');
      jwstLabel.setAttribute('x', l2Point.x + directionX * 22 - normalX * 18);
      jwstLabel.setAttribute('y', l2Point.y + directionY * 22 - normalY * 18);
      jwstLabel.setAttribute('dominant-baseline', 'central');
      jwstLabel.setAttribute('class', 'lagrange-small-label');
      jwstLabel.textContent = 'JWST';
      svg.appendChild(jwstLabel);

      target.appendChild(svg);

      summary.textContent = '';
      options.appendSummaryText(summary, t.lagrange_summary || 'Lagrange points are places where gravity and orbital motion balance so a spacecraft can stay near the Sun-Earth system with relatively little station-keeping.');
      options.appendSummaryLine(summary, (t.lagrange_system || 'System') + ': ', t.lagrange_system_value || 'Sun-Earth');
      options.appendSummaryLine(summary, (t.lagrange_l1l2 || 'L1/L2 distance') + ': ', '~1.5 Mio. km');
      options.appendSummaryLine(summary, (t.lagrange_stable || 'Stable points') + ': ', 'L4 · L5');
      options.appendSummaryLine(summary, t.lagrange_trojans + ': ', trojans.join(' · '));
      options.appendSummaryLine(summary, (t.lagrange_jwst || 'JWST') + ': ', t.lagrange_jwst_value || 'Halo orbit near L2');
      options.appendSummaryLine(summary, (t.lagrange_jwst_reason || 'Why L2') + ': ', t.lagrange_jwst_reason_value || 'Sun, Earth and Moon stay on one side; deep space stays dark and cold.');
    }

    return {render};
  }
  return {create};
})();
