window.PLANETENUHR_EXTERNAL_CONTENT_CONSENT = (() => {
  'use strict';

  /** Coordinates the consent controls and loading of the optional live cards.
   * @param {object} options DOM, templates, translations, preference store, layout and providers.
   * @returns {object} Methods to initialize consent and refresh approved providers.
   */
  function create(options){
    const controls = new Map();
    let channel;

    /** Wires one card's inline notice and header settings button.
     * @param {string} key Card and preference key. @param {object} provider Notice and load operations.
     * @returns {{restore:Function, refresh:Function, checkExpiry:Function}} Operations for one consent control.
     */
    function bindCard(key, provider){
      const card = options.document.querySelector('[data-help-key="' + key + '"]');
      const button = card.querySelector('.card-external-settings');
      const content = card.querySelector('.external-content-live');
      const fragment = options.cloneTemplate('externalContentConsentTemplate');
      const panel = fragment.firstElementChild;
      const checkbox = panel.querySelector('input');
      const decline = panel.querySelector('.external-content-decline');
      const notice = panel.querySelector('.external-content-notice');
      const choiceNote = panel.querySelector('.external-content-choice-note');
      const privacy = panel.querySelector('a');
      const feedback = panel.querySelector('[role="status"]');
      const t = options.getTranslations();
      let active;
      let pending;
      let expiresAt;
      let expiryTimer;
      let saving = false;
      let readId = 0;

      panel.id = 'external-consent-' + key;
      notice.id = panel.id + '-notice';
      notice.textContent = t['external_notice_' + key];
      choiceNote.id = panel.id + '-choice';
      choiceNote.textContent = t.external_consent_note;
      privacy.href = provider.privacyUrl;
      privacy.textContent = t['external_privacy_' + key];
      checkbox.setAttribute('aria-describedby', notice.id + ' ' + choiceNote.id);
      panel.querySelector('.external-content-label').textContent = t['external_allow_' + key];
      decline.textContent = t.external_consent_decline;
      content.before(fragment);
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-label', t['external_settings_' + key]);
      button.title = t['external_settings_' + key];
      button.hidden = false;
      card.classList.add('has-external-settings');

      /** Shows or hides the consent panel without changing the user's choice.
       * @param {boolean} open Whether to show the checkbox. @returns {void}
       */
      function setOpen(open){
        panel.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        options.requestLayout();
      }

      /** Refreshes approved content while sharing a load already in progress.
       * No parameters. @returns {void}
       */
      function refresh(){
        checkExpiry();
        if (!active || pending) return;
        const request = active;
        pending = provider.load(request.signal).finally(() => {
          if (active === request) pending = null;
        });
      }

      /** Stops an expired grant, including when a background tab resumes.
       * No parameters. @returns {void}
       */
      function checkExpiry(){
        if (active && expiresAt <= Date.now()) apply({status:'expired'});
      }

      /** Schedules rechecking without exceeding the browser's maximum timer delay.
       * No parameters. @returns {void}
       */
      function scheduleExpiry(){
        checkExpiry();
        if (active) {
          const delay = Math.min(expiresAt - Date.now(), 2147483647);
          expiryTimer = options.window.setTimeout(scheduleExpiry, delay);
        }
      }

      /** Applies a choice and stops live content whenever the grant is no longer valid.
       * @param {{status:string,expiresAt?:number}} choice Effective preference. @returns {void}
       */
      function apply(choice){
        const allowed = choice.status === 'granted' && choice.expiresAt > Date.now();
        const denied = choice.status === 'denied';
        const starting = allowed && !active;
        options.window.clearTimeout(expiryTimer);
        checkbox.checked = allowed;
        decline.hidden = allowed || denied;
        content.hidden = !allowed;
        if (allowed) {
          expiresAt = choice.expiresAt;
          if (starting) active = new options.window.AbortController();
        } else if (active) {
          active.abort();
          active = null;
          pending = null;
          provider.clear();
        }
        if ((allowed || denied) && panel.contains(options.document.activeElement)) button.focus({preventScroll:true});
        setOpen(!allowed && !denied);
        if (choice.status === 'expired' || (choice.status === 'granted' && !allowed)) {
          feedback.textContent = t.external_consent_expired;
        }
        if (allowed) scheduleExpiry();
        if (starting) refresh();
      }

      /** Restores the stored choice on startup or after another tab saves it.
       * No parameters. @returns {Promise<void>}
       */
      async function restore(){
        if (saving) return;
        const currentRead = ++readId;
        try {
          const choice = await options.preferences.readChoice(key, provider.version);
          if (currentRead === readId) {
            feedback.textContent = '';
            apply(choice);
          }
        } catch {
          if (currentRead === readId) {
            apply({status:'unset'});
            feedback.textContent = t.external_consent_read_error;
          }
        } finally {
          if (currentRead === readId) {
            checkbox.disabled = false;
            decline.disabled = false;
          }
        }
      }

      /** Persists an explicit choice, stopping live content immediately on revocation.
       * @param {boolean} allowed Whether the visitor grants access. @returns {Promise<void>}
       */
      async function save(allowed){
        const returnFocus = panel.contains(options.document.activeElement);
        readId++;
        saving = true;
        let committed = false;
        checkbox.disabled = true;
        decline.disabled = true;
        feedback.textContent = '';
        if (!allowed) {
          if (returnFocus) button.focus({preventScroll:true});
          apply({status:'denied'});
        }
        try {
          const choice = await options.preferences.write(key, provider.version, allowed);
          committed = true;
          apply(choice);
          if (returnFocus && panel.hidden) button.focus({preventScroll:true});
          if (channel) channel.postMessage(key);
        } catch {
          apply({status:'unset'});
          feedback.textContent = t.external_consent_write_error;
        } finally {
          saving = false;
          checkbox.disabled = false;
          decline.disabled = false;
        }
        if (committed && channel) restore();
      }

      /** Toggles card settings and focuses the checkbox when opened by the user.
       * No parameters. @returns {void}
       */
      function toggleSettings(){
        const open = panel.hidden;
        setOpen(open);
        if (open) checkbox.focus();
      }

      /** Saves the checkbox state after a grant or revocation. @returns {void} */
      function saveCheckbox(){
        save(checkbox.checked);
      }

      /** Records a refusal without a previous grant. @returns {void} */
      function saveDecline(){
        save(false);
      }

      checkbox.addEventListener('change', saveCheckbox);
      decline.addEventListener('click', saveDecline);
      button.addEventListener('click', toggleSettings);
      setOpen(true);
      return {restore,refresh,checkExpiry};
    }

    /** Initializes the consent controls, restores each choice and listens for changes from other tabs.
     * No parameters. @returns {void}
     */
    function init(){
      if (controls.size) return;
      if (typeof options.window.BroadcastChannel === 'function') {
        try {
          channel = new options.window.BroadcastChannel('planetenuhr-external-content');
          channel.onmessage = event => controls.get(event.data)?.restore();
        } catch {
          // The choices still persist if the browser prevents tab synchronization.
        }
      }
      for (const [key, provider] of Object.entries(options.providers)) {
        const control = bindCard(key, provider);
        controls.set(key, control);
        control.restore();
      }
      options.document.addEventListener('visibilitychange', checkExpiry);
      options.window.addEventListener('pageshow', checkExpiry);
    }

    /** Checks deadlines after returning to an open page. @returns {void} */
    function checkExpiry(){
      controls.forEach(control => control.checkExpiry());
    }

    /** Refreshes only cards with an active grant.
     * No parameters. @returns {void}
     */
    function refresh(){
      controls.forEach(control => control.refresh());
    }

    return {init,refresh};
  }

  return {create};
})();
