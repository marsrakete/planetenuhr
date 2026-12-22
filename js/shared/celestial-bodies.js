window.PLANETENUHR_BODY_VISUALS = (() => {
  'use strict';
  let nextInstance = 0;
  let templateLoad;
  let templates;

  /** Fetches and validates the templates defined by the shared body registry.
   * @param {HTMLTemplateElement} source Local versioned template URL and its owning document.
   * @returns {Promise<void>} Resolves after every required SVG is ready to clone.
   */
  async function fetchTemplates(source){
    const url = source.dataset.templateUrl;
    const response = await fetch(url,{mode:'same-origin'});
    if (!response.ok) throw new Error('Unable to load ' + url + ' (' + response.status + ')');
    const markup = source.ownerDocument.createElement('template');
    markup.innerHTML = await response.text();
    const loadedTemplates = new Map();
    const ids = new Set(Object.values(window.PLANETENUHR_BODY_CONFIG).map(body => body.template));
    for (const id of ids) {
      const template = markup.content.querySelector('template#' + id);
      const svg = template?.content.firstElementChild;
      if (svg?.localName !== 'svg' || svg.namespaceURI !== 'http://www.w3.org/2000/svg' || !svg.querySelector('[data-body-disc]')) {
        throw new Error('Invalid celestial body template: ' + id);
      }
      loadedTemplates.set(id, svg);
    }
    templates = loadedTemplates;
  }

  /** Shares one local template request among concurrent callers and retains the loaded SVGs.
   * @param {HTMLTemplateElement} source Placeholder carrying the versioned template URL.
   * @returns {Promise<void>} Readiness of the common body illustrations.
   */
  function loadTemplates(source){
    if (!templateLoad) {
      templateLoad = fetchTemplates(source);
    }
    return templateLoad;
  }

  /**
   * Builds the illuminated region of an orthographically projected lunar sphere.
   * @param {number} phase Synodic fraction: 0 new, 0.25 first quarter, 0.5 full.
   * @returns {string} Closed SVG path on the 128-unit Moon template.
   */
  function illuminatedPath(phase){
    const fraction = ((phase % 1) + 1) % 1;
    const cosine = Math.cos(2 * Math.PI * fraction);
    const terminatorRadius = Math.abs(55 * cosine);
    let outerSweep = 1;
    if (fraction > 0.5) {
      outerSweep = 0;
    }
    let innerSweep = outerSweep;
    if (cosine >= 0) {
      innerSweep = 1 - outerSweep;
    }
    const outer = 'M 64 9 A 55 55 0 0 ' + outerSweep + ' 64 119';
    if (terminatorRadius < 0.000001) {
      return outer + ' L 64 9 Z';
    }
    return outer + ' A ' + terminatorRadius + ' 55 0 0 ' + innerSweep + ' 64 9 Z';
  }


  /** Creates an independent body illustration with private SVG paint/clip IDs.
   * @param {string} bodyKey Key from PLANETENUHR_BODY_CONFIG.
   * @param {object} [options={}] Optional Moon phase and Earth shadow rotation in degrees.
   * @returns {SVGSVGElement} Decorative, scalable illustration ready for any host.
   */
  function create(bodyKey, options = {}){
    const config = window.PLANETENUHR_BODY_CONFIG[bodyKey];
    if (!config) throw new RangeError('Unknown body: ' + bodyKey);
    if (!templates) throw new Error('Celestial body templates have not loaded');
    const svg = templates.get(config.template).cloneNode(true);
    const prefix = 'body-' + (++nextInstance) + '-';
    const ids = new Map();
    svg.querySelectorAll('[id]').forEach(node => {
      ids.set(node.id, prefix + node.id);
      node.id = prefix + node.id;
    });
    // Only paint and clip references depend on instance IDs. Skip plain terrain paths.
    svg.querySelectorAll('[fill^="url(#"], [stroke^="url(#"], [clip-path^="url(#"]').forEach(node => {
      Array.from(node.attributes).forEach(attribute => {
        let value = attribute.value;
        ids.forEach((replacement, original) => {value = value.replaceAll('url(#' + original + ')', 'url(#' + replacement + ')');});
        if (value !== attribute.value) node.setAttribute(attribute.name, value);
      });
    });
    svg.classList.add('body-visual');
    svg.dataset.body = bodyKey;
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    update(svg, options);
    return svg;
  }

  /** Updates lighting in place without replacing geometry, gradients or clip paths.
   * @param {SVGSVGElement} svg Body returned by create.
   * @param {object} [options={}] Moon phase (0 new, .5 full) and surface rotationAngle in degrees; Earth shadowAngle (default 0).
   * @returns {void}
   */
  function update(svg, options = {}){
    if (svg.dataset.body === 'moon' || svg.dataset.body === 'moonFarSide') {
      let phase = .5;
      if (Number.isFinite(options.phase)) phase = options.phase;
      svg.querySelector('[data-moon-shadow]').setAttribute('d', illuminatedPath(phase + .5));
      let rotationAngle = 0;
      if (Number.isFinite(options.rotationAngle)) rotationAngle = options.rotationAngle;
      svg.querySelector('[data-moon-surface]').setAttribute('transform', 'rotate(' + rotationAngle + ' 64 64)');
    }
    if (svg.dataset.body === 'earth') {
      let angle = 0;
      if (Number.isFinite(options.shadowAngle)) angle = options.shadowAngle;
      svg.querySelector('[data-earth-shadow]').setAttribute('transform', 'rotate(' + angle + ' 64 64)');
    }
  }

  /** Reuses a host's illustration when its body key is unchanged.
   * @param {Element} host HTML or SVG container dedicated to one body.
   * @param {string} bodyKey Configured body. @param {object} [options={}] Lighting options.
   * @returns {SVGSVGElement} Mounted illustration, retained for subsequent updates.
   */
  function mount(host, bodyKey, options = {}){
    let svg = host.firstElementChild;
    if (!svg || svg.dataset.body !== bodyKey) {
      svg = create(bodyKey, options);
      host.replaceChildren(svg);
    } else {
      update(svg, options);
    }
    return svg;
  }

  /** Centers shared artwork on an SVG group and scales it to a globe radius.
   * @param {SVGGElement} host Group reserved for the artwork.
   * @param {string} bodyKey Configured body with a marked disc in its template.
   * @param {number} radius Globe radius in the enclosing plot's SVG units.
   * @param {object} [options] Lighting options passed to the shared body renderer.
   * @returns {SVGSVGElement} Retained body illustration.
   */
  function mountScaled(host, bodyKey, radius, options){
    let svg = host.firstElementChild;
    if (!svg || svg.dataset.body !== bodyKey) {
      svg = mount(host, bodyKey, options);
    } else if (options) {
      update(svg, options);
    }
    if (!svg.classList.contains('body-visual-scaled')) {
      const disc = svg.querySelector('[data-body-disc]');
      const box = svg.viewBox.baseVal;
      svg.classList.add('body-visual-scaled');
      svg.dataset.discRadius = disc.getAttribute('r');
      svg.setAttribute('x', box.x - Number(disc.getAttribute('cx')));
      svg.setAttribute('y', box.y - Number(disc.getAttribute('cy')));
      svg.setAttribute('width', box.width);
      svg.setAttribute('height', box.height);
    }
    const transform = 'scale(' + radius / Number(svg.dataset.discRadius) + ')';
    if (host.getAttribute('transform') !== transform) host.setAttribute('transform', transform);
    return svg;
  }

  return {loadTemplates, create, update, mount, mountScaled, illuminatedPath};
})();
