/* Card adapter for shared Earth/Moon artwork; astronomical calculations stay unchanged. */
window.PLANETENUHR_EARTH_MOON_VISUALS = (() => {
  /** Updates the orbit overview and the selected date's observed Moon phase.
   * @param {number} phase Existing synodic fraction (0 new, .5 full).
   * @returns {void}
   */
  function render(phase){
    const bodies = window.PLANETENUHR_BODY_VISUALS;
    bodies.mount(document.getElementById('earthMoonGlobe'), 'earth');
    bodies.mount(document.getElementById('emIcon'), 'moon', {phase:.75,rotationAngle:0});
    bodies.mount(document.getElementById('moonIcon'), 'moon', {phase});
  }

  /** Keeps the small Moon's sunlit half fixed while synchronizing surface rotation with its orbit.
   * @param {number} orbitAngle Moon's current orbital angle in radians. @returns {void}
   */
  function updateOrbitMoon(orbitAngle){
    const moon = document.getElementById('emIcon');
    if (!moon || !moon.firstElementChild) {
      return;
    }
    const fullTurn = 2 * Math.PI;
    const normalizedAngle = ((orbitAngle % fullTurn) + fullTurn) % fullTurn;
    const rotation = normalizedAngle * 180 / Math.PI;
    window.PLANETENUHR_BODY_VISUALS.update(moon.firstElementChild, {phase:.75,rotationAngle:rotation});
  }

  /** Shares the globes and schematic shadow cone used in left-lit eclipse diagrams.
   * @param {object} options Diagram template, body renderer and localized shadow labels.
   * @returns {object} Diagram methods for adding globes and a cast shadow.
   */
  function createEclipseArtwork({template, bodyVisuals, shadowLabels}){
    const globeTemplate = template.querySelector('[data-eclipse-globe-position]');
    const shadowTemplate = template.querySelector('[data-eclipse-cast-shadow]');
    const labelTemplate = template.querySelector('[data-eclipse-shadow-label]');

    /** Places a globe with its sunlit hemisphere facing left.
     * @param {SVGElement} svg Diagram. @param {string} body Shared globe key.
     * @param {{x:number,y:number,radius:number}} disc Globe geometry. @returns {void}
     */
    function appendGlobe(svg, body, disc){
      const position = globeTemplate.cloneNode(true);
      position.setAttribute('transform', 'translate(' + disc.x + ' ' + disc.y + ')');
      let lighting = {shadowAngle:0};
      if (body === 'moon') lighting = {phase:.75};
      svg.appendChild(position);
      bodyVisuals.mountScaled(position.firstElementChild, body, disc.radius, lighting);
    }

    /** Adds the cast shadow behind the aligned globes during a known eclipse.
     * @param {SVGElement} svg Diagram. @param {string|null} kind Global eclipse kind.
     * @param {{x:number,y:number,radius:number}} earth Earth geometry.
     * @param {{x:number,y:number,radius:number}} moon Moon geometry.
     * @param {number} [labelY] Vertical position of the optional label. @returns {void}
     */
    function appendCastShadow(svg, kind, earth, moon, labelY){
      if (kind !== 'solar' && kind !== 'lunar') return;
      let caster = earth;
      let receiver = moon;
      let endRadius = earth.radius * 9 / 16;
      if (kind === 'solar') {
        caster = moon;
        receiver = earth;
        endRadius = moon.radius * 3 / 8.5;
      }
      const path = shadowTemplate.cloneNode(true);
      path.dataset.eclipseCastShadow = kind;
      path.setAttribute('d', `M ${caster.x} ${caster.y - caster.radius} L ${receiver.x} ${receiver.y - endRadius} V ${receiver.y + endRadius} L ${caster.x} ${caster.y + caster.radius} Z`);
      svg.appendChild(path);
      if (Number.isFinite(labelY)) {
        const label = labelTemplate.cloneNode(true);
        label.setAttribute('x', (caster.x + receiver.x) / 2);
        label.setAttribute('y', labelY);
        label.textContent = shadowLabels[kind];
        svg.appendChild(label);
      }
    }

    return {appendGlobe, appendCastShadow};
  }

  return {render, updateOrbitMoon, createEclipseArtwork, illuminatedPath:window.PLANETENUHR_BODY_VISUALS.illuminatedPath};
})();
