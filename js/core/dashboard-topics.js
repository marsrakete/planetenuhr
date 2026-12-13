window.PLANETENUHR_DASHBOARD_TOPICS = (() => {
  'use strict';

  /** Mounts the topic bar and controls visibility without rebuilding the cards.
   * @param {object} options Grid, toolbar, desktop/mobile hosts, media query, button template, topics, translations and callbacks.
   * @returns {object} Methods to apply the selected topic and reveal destination cards.
   */
  function create({grid, toolbar, desktopHost, mobileHost, mobile, buttonTemplate, topics, copy, onChange, onSelection}){
    let active = 'overview';
    const buttons = new Map();
    const cardSelector = '.display-container[data-help-key]';

    /** Applies the current filter to one card, including a card mounted after startup.
     * @param {HTMLElement} card Dashboard card with a help key. @returns {void}
     */
    function applyCard(card){
      card.toggleAttribute('data-dashboard-topic-hidden',
        active !== 'all' && !topics[active].includes(card.dataset.helpKey));
    }

    /** Reveals the active mobile topic by scrolling only the horizontal strip, preserving page position.
     * No parameters. @returns {void}
     */
    function revealActiveTopic(){
      if (!mobile.matches) {
        return;
      }
      const bounds = toolbar.getBoundingClientRect();
      const selectedBounds = buttons.get(active).getBoundingClientRect();
      if (selectedBounds.left < bounds.left + 8) {
        toolbar.scrollLeft += selectedBounds.left - bounds.left - 8;
      } else if (selectedBounds.right > bounds.right - 8) {
        toolbar.scrollLeft += selectedBounds.right - bounds.right + 8;
      }
    }

    /** Moves the single shared strip outside sticky controls on mobile and back inside on desktop.
     * No parameters. @returns {void}
     */
    function mountToolbar(){
      if (mobile.matches) {
        mobileHost.appendChild(toolbar);
        revealActiveTopic();
      } else {
        desktopHost.appendChild(toolbar);
        toolbar.scrollLeft = 0;
      }
    }

    /** Applies a known topic and updates the accessible button state.
     * @param {string} topic Requested topic key. @returns {boolean} Whether the selection changed.
     */
    function select(topic){
      if (!buttons.has(topic)) return false;
      const changed = active !== topic;
      active = topic;
      for (const [key,button] of buttons) button.setAttribute('aria-pressed',String(key === active));
      revealActiveTopic();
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
        onSelection(key);
      });
      buttons.set(key,button);
      toolbar.appendChild(button);
    }
    toolbar.setAttribute('aria-label',copy.dashboard_topics_label);
    toolbar.hidden = false;
    mountToolbar();
    mobile.addEventListener('change',mountToolbar);

    return {select,applyCard,revealCard};
  }

  return {create};
})();
