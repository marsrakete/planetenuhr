window.PLANETENUHR_CARD_NAVIGATION = (() => {
  'use strict';
  /** Normalizes a help key or generated card id for matching.
   * @param {string} rawValue Raw card token. @returns {string} Normalized token.
   */
  function normalizeCardToken(rawValue){
    if (!rawValue) {
      return '';
    }
    return String(rawValue).trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+/, '').replace(/_+$/, '');
  }

  /** Creates the owner of requested-card state and card deep links.
   * @param {object} options Document, window, selection context and date-key formatter.
   * @returns {object} Navigation operations; starts no listeners or timers.
   */
  function create(options){
    const document = options.document;
    const window = options.window;
    let requestedCardKey = '';
    let pendingDestinationHighlight = null;
    let pendingStaticHighlight = null;

    /** Entfernt eine vorherige statische Zielmarkierung samt Ablauf-Timer.
     * @returns {void}
     */
    function clearPendingStaticHighlight(){
      if (!pendingStaticHighlight) {
        return;
      }
      window.clearTimeout(pendingStaticHighlight.timeoutId);
      pendingStaticHighlight.card.classList.remove('is-navigation-highlight');
      pendingStaticHighlight = null;
    }

    /** Sets the requested destination without navigating.
     * @param {string} key Normalized card key. @returns {void}
     */
    function setRequestedCardKey(key){ requestedCardKey = key; }

    /** Returns the destination maintained in the URL.
     * No parameters. @returns {string} Requested card key.
     */
    function getRequestedCardKey(){ return requestedCardKey; }

    /** Finds a card by its help key or existing id.
     * @param {string} rawValue Query parameter. @returns {HTMLElement|null} Matching card.
     */
    function cardElementFromParameter(rawValue){
      const normalized = normalizeCardToken(rawValue);
      if (!normalized) {
        return null;
      }
      for (const card of document.querySelectorAll('.display-container[data-help-key]')) {
        if (normalizeCardToken(card.getAttribute('data-help-key')) === normalized || normalizeCardToken(card.id) === normalized) {
          return card;
        }
      }
      return null;
    }

    /** Assigns stable ids without overwriting existing anchors.
     * No parameters. @returns {void}
     */
    function applyCardAnchorIds(){
      document.querySelectorAll('.display-container[data-help-key]').forEach(card => {
        const key = normalizeCardToken(card.getAttribute('data-help-key'));
        if (key && !card.id) {
          card.id = 'card-' + key;
        }
      });
    }

    /** Synchronizes selection parameters without navigation.
     * No parameters. @returns {void}
     */
    function syncUrlState(){
      const url = window.PLANETENUHR_DASHBOARD_CONTEXT.selectionUrl(window.location.href, options.getContext(), requestedCardKey);
      window.history.replaceState(null, '', url);
    }

    /** Stores the chosen topic and clears an earlier card destination.
     * @param {string} topic Selected dashboard topic. @returns {void}
     */
    function selectDashboardTopic(topic){
      requestedCardKey = '';
      const url = new URL(window.location.href);
      url.searchParams.delete('card');
      if (topic === 'overview') url.searchParams.delete('topic');
      else url.searchParams.set('topic',topic);
      const fragment = url.hash.slice(1);
      if (fragment.startsWith('card-') || cardElementFromParameter(fragment)) url.hash = '';
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }

    /** Reveals a filtered destination and waits for its grid layout, if needed.
     * @param {HTMLElement} card Destination card. @param {Function} action Navigation after layout. @returns {void}
     */
    function withVisibleCard(card, action){
      if (options.revealCard) options.revealCard(card, action);
      else action();
    }

    /** Builds a link retaining the current day, city and language.
     * @param {string} key Destination help key. @returns {string} Absolute URL.
     */
    function dailyHighlightCardUrl(key){
      const selection = options.getContext();
      const url = new URL(window.location.href);
      url.searchParams.set('date', options.formatDateKey(selection.date).replaceAll('-', ''));
      url.searchParams.set('place', selection.location.name);
      url.searchParams.set('lang', selection.language);
      url.searchParams.set('card', key);
      const card = cardElementFromParameter(key);
      if (card) {
        url.hash = card.id;
      }
      return url.href;
    }

    /** Markiert die angesprungene Kachel kurz mit einem wiederholbaren CSS-Effekt.
     * @param {HTMLElement} card Zielkachel. @returns {void}
     */
    function highlightDestinationCard(card){
      clearPendingStaticHighlight();
      card.classList.remove('is-navigation-highlight');
      void card.offsetWidth;
      card.classList.add('is-navigation-highlight');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        const timeoutId = window.setTimeout(() => {
          if (!pendingStaticHighlight || pendingStaticHighlight.timeoutId !== timeoutId) {
            return;
          }
          pendingStaticHighlight.card.classList.remove('is-navigation-highlight');
          pendingStaticHighlight = null;
        }, 2600);
        pendingStaticHighlight = {card,timeoutId};
      }
    }

    /** Scrollt zur Zielkachel und startet die Markierung erst nach dem Scrollen.
     * @param {HTMLElement} card Zielkachel.
     * @param {ScrollBehavior} behavior Sofortiges oder weiches Scrollen.
     * @returns {void}
     */
    function scrollToDestinationCard(card, behavior){
      clearPendingStaticHighlight();
      if (pendingDestinationHighlight) {
        document.removeEventListener('scrollend', pendingDestinationHighlight.onScrollEnd);
        window.clearTimeout(pendingDestinationHighlight.timeoutId);
        pendingDestinationHighlight = null;
      }

      card.classList.remove('is-navigation-highlight');
      if (behavior === 'auto') {
        card.scrollIntoView({behavior,block:'start',inline:'nearest'});
        highlightDestinationCard(card);
        return;
      }

      const distance = Math.abs(card.getBoundingClientRect().top - 140);
      let fallbackDelay = distance * 0.7;
      if (fallbackDelay < 1400) {
        fallbackDelay = 1400;
      }
      if (fallbackDelay > 5000) {
        fallbackDelay = 5000;
      }

      const finish = () => {
        if (!pendingDestinationHighlight || pendingDestinationHighlight.finish !== finish) {
          return;
        }
        document.removeEventListener('scrollend', pendingDestinationHighlight.onScrollEnd);
        window.clearTimeout(pendingDestinationHighlight.timeoutId);
        pendingDestinationHighlight = null;
        highlightDestinationCard(card);
      };
      const onScrollEnd = () => finish();
      const timeoutId = window.setTimeout(finish, fallbackDelay);
      pendingDestinationHighlight = {finish,onScrollEnd,timeoutId};
      document.addEventListener('scrollend', onScrollEnd, {once:true});
      card.scrollIntoView({behavior,block:'start',inline:'nearest'});
    }

    /** Opens and focuses a destination while retaining the selected day and place.
     * @param {string} key Destination help key. @returns {void}
     */
    function openDailyHighlightCard(key){
      const card = cardElementFromParameter(key);
      if (!card) {
        return;
      }
      requestedCardKey = key;
      syncUrlState();
      withVisibleCard(card, () => {
        if (requestedCardKey !== key) return;
        card.setAttribute('tabindex', '-1');
        card.focus({preventScroll:true});
        let behavior = 'smooth';
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          behavior = 'auto';
        }
        scrollToDestinationCard(card, behavior);
      });
    }

    /** Positions the initial deep-link card after layout has settled.
     * @param {string} [key=requestedCardKey] Explicit destination key or fragment without the hash.
     * @returns {void}
     */
    function scrollToRequestedCard(key = requestedCardKey){
      if (!key) {
        return;
      }
      const card = cardElementFromParameter(key);
      if (!card) {
        return;
      }
      withVisibleCard(card, () => {
        card.scrollIntoView({behavior:'auto',block:'start',inline:'nearest'});
      });
    }

    /** Keeps a deep link aligned while late dashboard content changes the grid.
     * @param {Promise} ready Resolves when the asynchronously mounted cards are ready.
     * @param {Function} scheduleLayout Queues a callback after the grid is measured.
     * @returns {Promise<void>} Resolves when initial positioning has been scheduled.
     */
    async function positionInitialCard(ready, scheduleLayout){
      const key = requestedCardKey;
      if (!key) return;
      const controller = new window.AbortController();
      const {signal} = controller;
      for (const type of ['pointerdown','touchstart','wheel','keydown','pagehide']){
        window.addEventListener(type, () => controller.abort(), {capture:true, passive:true, signal});
      }
      await ready;
      const card = cardElementFromParameter(key);
      if (!card || signal.aborted || requestedCardKey !== key) {
        controller.abort();
        return;
      }

      /** Aligns the target below the sticky controls until the visitor takes over.
       * No parameters. @returns {void}
       */
      function align(){
        if (signal.aborted || requestedCardKey !== key || !card.getClientRects().length) return;
        const margin = parseFloat(window.getComputedStyle(card).scrollMarginTop) || 0;
        const delta = card.getBoundingClientRect().top - margin;
        if (Math.abs(delta) > 1) window.scrollBy({top:delta,behavior:'instant'});
      }

      scheduleLayout(() => {
        if (signal.aborted) return;
        withVisibleCard(card, () => {
          align();
          // Deferred grid passes, font loads and native fragment scrolling can move the target again.
          for (const delay of [120,320,800,1600]) window.setTimeout(align,delay);
          window.setTimeout(() => controller.abort(),1700);
        });
      });
    }

    return {positionInitialCard,setRequestedCardKey,getRequestedCardKey,cardElementFromParameter,applyCardAnchorIds,
      syncUrlState,selectDashboardTopic,dailyHighlightCardUrl,openDailyHighlightCard,scrollToRequestedCard};
  }
  return {create,normalizeCardToken};
})();
