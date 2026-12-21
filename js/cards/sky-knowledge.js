window.PLANETENUHR_KNOWLEDGE = (() => {
  'use strict';

  /**
   * Moves an index through a fixed sequence, wrapping at both ends.
   * @param {number} index Current integer index.
   * @param {number} offset Signed integer movement.
   * @param {number} count Number of entries, a positive integer.
   * @returns {number} Wrapped index, or -1 for invalid input or an empty sequence.
   */
  function cyclicIndex(index, offset, count){
    if (!Number.isInteger(index) || !Number.isInteger(offset) || !Number.isInteger(count) || count <= 0) {
      return -1;
    }
    let result = (index + offset) % count;
    if (result < 0) {
      result += count;
    }
    if (result === 0) {
      return 0;
    }
    return result;
  }

  /**
   * Wires a persistent knowledge card and starts with the first configured entry.
   * @param {object} dependencies Language, translations, shared planet and spacecraft artwork, layout adapters.
   * @returns {{render:Function,selectEntry:Function}} Controller preserving configured order while translating or selecting a related entry.
   */
  function create(dependencies){
    const entries = window.PLANETENUHR_MNEMONICS.entries;
    const byId = new Map(entries.map(entry => [entry.id, entry]));
    const card = document.querySelector('[data-help-key="sky_knowledge"]');
    const fragment = document.getElementById('knowledgeEntryTemplate').content.cloneNode(true);
    const article = fragment.querySelector('article');
    const title = fragment.querySelector('[data-knowledge-title]');
    const quote = fragment.querySelector('[data-knowledge-original]');
    const subtitle = fragment.querySelector('[data-knowledge-subtitle]');
    const explanation = fragment.querySelector('[data-knowledge-explanation]');
    const closing = fragment.querySelector('[data-knowledge-closing]');
    const note = fragment.querySelector('[data-knowledge-note]');
    const own = fragment.querySelector('[data-knowledge-own]');
    const sourceList = fragment.querySelector('[data-knowledge-sources]');
    const facts = fragment.querySelector('[data-knowledge-facts]');
    const related = fragment.querySelector('[data-knowledge-related]');
    const relatedLabel = fragment.querySelector('[data-knowledge-related-label]');
    const relatedLinks = fragment.querySelector('[data-knowledge-related-links]');
    const previousButton = document.getElementById('knowledgePrevious');
    const nextButton = document.getElementById('knowledgeNext');
    const graphics = window.PLANETENUHR_KNOWLEDGE_GRAPHICS.create(
      fragment.querySelector('[data-knowledge-graphic]'), dependencies.artwork, dependencies.spacecraftArtwork
    );
    const order = entries.map(entry => entry.id);
    let cursor = 0;
    let renderedId = '';
    document.getElementById('knowledgeContent').appendChild(fragment);

    /**
     * Updates only source links when the entry changes, using the shared link template.
     * @param {object} entry Selected configuration entry.
     * @returns {void}
     */
    function renderSources(entry){
      if (renderedId === entry.id) {
        return;
      }
      const links = document.createDocumentFragment();
      entry.sources.forEach(source => {
        const sourceFragment = document.getElementById('knowledgeSourceTemplate').content.cloneNode(true);
        const link = sourceFragment.querySelector('a');
        link.textContent = source.label;
        link.href = source.url;
        links.appendChild(sourceFragment);
      });
      sourceList.replaceChildren(links);
      renderedId = entry.id;
    }

    /** Fills optional factor definitions using the shared fact template.
     * @param {object} copy Localized content with optional label/value facts.
     * @returns {void} Hides and clears the list when the entry has no facts.
     */
    function renderFacts(copy){
      const definitions = document.createDocumentFragment();
      for (const [label, value] of copy.facts || []) {
        const definition = document.getElementById('knowledgeFactTemplate').content.cloneNode(true);
        definition.querySelector('dt').textContent = label;
        definition.querySelector('dd').textContent = value;
        definitions.appendChild(definition);
      }
      facts.replaceChildren(definitions);
      facts.hidden = !facts.childElementCount;
    }

    /** Renders localized links to existing entries without duplicating articles or changing their order.
     * @param {object} entry Current entry with optional related ids.
     * @param {string} language Supported app language.
     * @returns {void} Replaces only the related-entry buttons.
     */
    function renderRelated(entry, language){
      const links = document.createDocumentFragment();
      for (const id of entry.related || []) {
        const target = byId.get(id);
        if (!target || target.id === entry.id) continue;
        const link = document.getElementById('knowledgeRelatedTemplate').content.cloneNode(true);
        const button = link.querySelector('button');
        button.dataset.knowledgeTarget = id;
        button.textContent = target.texts[language].title;
        links.appendChild(link);
      }
      relatedLinks.replaceChildren(links);
      related.hidden = !relatedLinks.childElementCount;
    }

    /** Translates and displays the retained entry without replacing controls or changing the order. No parameters. @returns {void} */
    function render(){
      let language = dependencies.getLanguage();
      if (!['de', 'en', 'fr'].includes(language)) {
        language = 'en';
      }
      const labels = dependencies.getTranslations();
      const entry = byId.get(order[cursor]);
      const copy = entry.texts[language];
      card.dataset.knowledgeId = entry.id;
      article.lang = language;
      document.getElementById('knowledgeHeading').textContent = labels.title_sky_knowledge;
      document.getElementById('knowledgeCategory').textContent = labels['knowledge_kind_' + entry.kind];
      document.getElementById('knowledgeCounter').textContent = labels.knowledge_counter
        .replace('{current}', String(cursor + 1)).replace('{total}', String(entries.length));
      previousButton.textContent = '‹ ' + labels.knowledge_previous;
      previousButton.setAttribute('aria-label', labels.knowledge_previous);
      previousButton.disabled = false;
      nextButton.textContent = labels.knowledge_next + ' ›';
      nextButton.setAttribute('aria-label', labels.knowledge_next);
      document.getElementById('knowledgeSourceLabel').textContent = labels.knowledge_sources;
      title.textContent = copy.title;
      quote.textContent = copy.mnemonic || entry.original?.text || '';
      quote.lang = language;
      if (!copy.mnemonic && entry.original) {
        quote.lang = entry.original.language;
      }
      quote.hidden = !quote.textContent;
      subtitle.textContent = copy.subtitle || '';
      subtitle.hidden = Boolean(copy.mnemonic) || !copy.subtitle || entry.original?.language === language;
      explanation.textContent = copy.explanation;
      renderFacts(copy);
      relatedLabel.textContent = labels.knowledge_related;
      renderRelated(entry, language);
      closing.hidden = !copy.closing;
      closing.textContent = copy.closing || '';
      note.hidden = !copy.note;
      note.textContent = copy.note || '';
      own.hidden = !entry.ownWording;
      own.textContent = labels.knowledge_own_wording;
      graphics.render(entry.id, language);
      renderSources(entry);
      dependencies.updateCardLayout(card);
    }

    /** Shows the next entry, wrapping from the last to the first. No parameters. @returns {void} */
    function next(){
      cursor = cyclicIndex(cursor, 1, order.length);
      render();
    }

    /** Selects an existing entry in configured order, keeping counters and subsequent navigation consistent.
     * @param {string} id Stable entry id.
     * @returns {boolean} True if found and displayed, false for unknown ids.
     */
    function selectEntry(id){
      const index = order.indexOf(id);
      if (index < 0) return false;
      cursor = index;
      render();
      return true;
    }

    relatedLinks.addEventListener('click', event => {
      const button = event.target.closest('[data-knowledge-target]');
      if (!button || !relatedLinks.contains(button)) return;
      if (selectEntry(button.dataset.knowledgeTarget)) {
        title.setAttribute('tabindex', '-1');
        title.focus({preventScroll:true});
      }
    });

    previousButton.addEventListener('click', () => {
      cursor = cyclicIndex(cursor, -1, order.length);
      render();
    });
    nextButton.addEventListener('click', next);
    render();
    return { render, selectEntry };
  }

  return { create, cyclicIndex };
})();
