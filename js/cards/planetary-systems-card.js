window.PLANETENUHR_PLANETARY_SYSTEMS_CARD = (() => {
  'use strict';

  /** Creates the controller for the eight-planet facts and moon-system card.
   * @param {object} dependencies Document, configured planets, translations, facts and shared artwork renderer.
   * @returns {{render:Function,select:Function}} Renderer and planet selector for the overview card.
   */
  function create(dependencies){
    const document = dependencies.document;
    const planets = dependencies.planets;
    const getTranslations = dependencies.getTranslations;

    /** Renders planet tabs and the selected planet's artwork, moons and fact list.
     * @returns {void} No value.
     */
    function render(){
      const tabs = document.getElementById('planetTabs');
      const target = document.getElementById('planetOverviewContent');
      const panelTemplate = document.getElementById('planetOverviewTemplate');
      const orbitTemplate = document.getElementById('planetMoonOrbitTemplate');
      if (!tabs || !target || !panelTemplate || !orbitTemplate || !Array.isArray(planets)) {
        return;
      }
      const translations = getTranslations();
      document.getElementById('titlePlanetsOverview').textContent = translations.title_planets_overview;
      tabs.replaceChildren();
      target.replaceChildren();
      for (const configuredPlanet of planets) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'planet-tab';
        button.id = 'planet-tab-' + configuredPlanet.key;
        button.dataset.planet = configuredPlanet.key;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-controls', 'planet-panel-' + configuredPlanet.key);
        button.textContent = translations['planet_' + configuredPlanet.key] || configuredPlanet.key;
        button.addEventListener('click', () => select(configuredPlanet.key));
        button.addEventListener('keydown', event => {
          const currentIndex = planets.findIndex(item => item.key === configuredPlanet.key);
          let nextIndex = currentIndex;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            nextIndex = (currentIndex + 1) % planets.length;
          } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            nextIndex = (currentIndex + planets.length - 1) % planets.length;
          } else if (event.key === 'Home') {
            nextIndex = 0;
          } else if (event.key === 'End') {
            nextIndex = planets.length - 1;
          } else {
            return;
          }
          event.preventDefault();
          const nextPlanet = planets[nextIndex];
          select(nextPlanet.key);
          document.getElementById('planet-tab-' + nextPlanet.key)?.focus();
        });
        tabs.appendChild(button);

        const fragment = panelTemplate.content.cloneNode(true);
        const panel = fragment.querySelector('[data-planet-panel]');
        const system = fragment.querySelector('[data-planet-system]');
        const planetArtwork = fragment.querySelector('[data-system-planet]');
        const planetName = fragment.querySelector('[data-system-name]');
        const facts = fragment.querySelector('[data-planet-facts]');
        if (!panel || !system || !planetArtwork || !planetName || !facts) {
          continue;
        }
        panel.id = 'planet-panel-' + configuredPlanet.key;
        panel.setAttribute('aria-labelledby', button.id);
        system.classList.add('planet-overview-system');
        dependencies.artwork.mountScaled(planetArtwork, configuredPlanet.key, 13);
        if (configuredPlanet.key === 'earth') {
          const earthShadow = planetArtwork.querySelector('[data-earth-shadow]');
          if (earthShadow) {
            earthShadow.remove();
          }
        }
        planetName.textContent = button.textContent;
        for (const moonData of configuredPlanet.moons) {
          const orbitFragment = orbitTemplate.content.cloneNode(true);
          const orbit = orbitFragment.querySelector('[data-planetary-orbit]');
          const label = orbitFragment.querySelector('[data-planetary-moon-label]');
          if (!orbit || !label) {
            continue;
          }
          orbit.style.setProperty('--planet-orbit-size', moonData.orbitSize + 'px');
          orbit.style.setProperty('--planet-orbit-duration', moonData.periodSeconds + 's');
          if (moonData.size) {
            orbit.querySelector('.planet-moon').style.setProperty('--planet-moon-size', moonData.size + 'px');
          }
          orbit.dataset.moon = moonData.key;
          label.dataset.moon = moonData.key;
          label.textContent = translations['moon_' + moonData.key] || moonData.key;
          system.insertBefore(orbitFragment, planetName);
        }
        target.appendChild(fragment);
        for (const fact of configuredPlanet.facts) {
          const term = document.createElement('dt');
          const description = document.createElement('dd');
          term.textContent = translations['planet_fact_' + fact.label] || fact.label;
          description.textContent = translations['planet_fact_' + fact.value] || fact.value;
          facts.append(term, description);
        }
      }
      select(planets[0].key);
    }

    /** Selects one planet and updates tab and panel accessibility state.
     * @param {string} planetKey Configured planet key.
     * @returns {void} No value.
     */
    function select(planetKey){
      const tabs = document.querySelectorAll('#planetTabs [role="tab"]');
      const panels = document.querySelectorAll('#planetOverviewContent [role="tabpanel"]');
      for (const tab of tabs) {
        const selected = tab.dataset.planet === planetKey;
        tab.classList.toggle('active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      }
      for (const panel of panels) {
        panel.hidden = panel.id !== 'planet-panel-' + planetKey;
      }
    }

    return {render,select};
  }

  return {create};
})();
