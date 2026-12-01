window.PLANETENUHR_DASHBOARD_TOPICS = (() => {
  'use strict';

  /** Mounts the topic bar and controls visibility without rebuilding the cards.
   * @param {object} options Grid, toolbar, mobile toggle and media query, topics, translations and callbacks.
   * @returns {object} Methods to apply the selected topic and reveal destination cards.
   */
  function create({document, grid, toolbar, toggle, mobile, buttonTemplate, topics, copy, onChange, onSelection}){
    let active = 'overview';
    let menuOpen = false;
    const buttons = new Map();
    const cardSelector = '.display-container[data-help-key]';

    /** Applies the current filter to one card, including a card mounted after startup.
     * @param {HTMLElement} card Dashboard card with a help key. @returns {void}
     */
    function applyCard(card){
      card.toggleAttribute('data-dashboard-topic-hidden',
        active !== 'all' && !topics[active].includes(card.dataset.helpKey));
    }

    /** Opens the mobile disclosure or closes it and optionally restores keyboard focus.
     * @param {boolean} open Desired menu state. @param {boolean} [restoreFocus=false] Return focus to the toggle.
     * @returns {void}
     */
    function setMenuOpen(open, restoreFocus = false){
      if (open === menuOpen) return;
      menuOpen = open;
      toolbar.classList.toggle('is-open',open);
      toggle.setAttribute('aria-expanded',String(open));
      if (open) buttons.get(active).focus({preventScroll:true});
      else if (restoreFocus) toggle.focus({preventScroll:true});
    }

    /** Applies a known topic and updates the accessible button state.
     * @param {string} topic Requested topic key. @returns {boolean} Whether the selection changed.
     */
    function select(topic){
      if (!buttons.has(topic)) return false;
      const changed = active !== topic;
      active = topic;
      for (const [key,button] of buttons) button.setAttribute('aria-pressed',String(key === active));
      for (const card of grid.querySelectorAll(cardSelector)) applyCard(card);
      if (changed) onChange();
      return changed;
    }

    /** Switches to a suitable topic when a navigation target is currently filtered out.
     * @param {HTMLElement} card Resolved target card. @returns {boolean} Whether the filter changed.
     */
    function revealCard(card){
      if (!grid.contains(card) || !card.hasAttribute('data-dashboard-topic-hidden')) return false;
      for (const key of buttons.keys()) {
        if (key !== 'overview' && topics[key].includes(card.dataset.helpKey)) return select(key);
      }
      return select('all');
    }

    for (const key of Object.keys(topics)) {
      const button = buttonTemplate.content.firstElementChild.cloneNode(true);
      button.dataset.dashboardTopic = key;
      button.textContent = copy['dashboard_topic_' + key];
      button.addEventListener('click',() => {
        select(key);
        setMenuOpen(false,true);
        onSelection(key);
      });
      buttons.set(key,button);
      toolbar.appendChild(button);
    }
    toolbar.setAttribute('aria-label',copy.dashboard_topics_label);
    toolbar.hidden = false;
    toggle.setAttribute('aria-label',copy.dashboard_topics_button);
    toggle.title = copy.dashboard_topics_button;
    toggle.hidden = false;
    toggle.addEventListener('click',() => setMenuOpen(mobile.matches && !menuOpen));
    document.addEventListener('pointerdown', event => {
      if (menuOpen && !toggle.contains(event.target) && !toolbar.contains(event.target)) setMenuOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuOpen) setMenuOpen(false,true);
    });
    mobile.addEventListener('change',() => setMenuOpen(false));

    return {select,applyCard,revealCard};
  }

  return {create};
})();
