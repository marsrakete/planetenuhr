window.PLANETENUHR_DIAGRAM_DETAILS = (() => {
  'use strict';

  /**
   * Returns the solar-system HTML drawing or visible labelled SVG diagrams.
   * @param {HTMLElement} card Dashboard card.
   * @returns {Element[]} Current diagrams, excluding tiny decorative symbols.
   */
  function diagrams(card){
    const solarSystem = card.querySelector('#solarSystem');
    if (solarSystem && solarSystem.getBoundingClientRect().width > 0) return [solarSystem];
    return Array.from(card.querySelectorAll('svg')).filter(svg => {
      if (svg.hasAttribute('data-live-diagram')) return false;
      const rect = svg.getBoundingClientRect();
      return rect.width > 80 && rect.height > 60 && svg.querySelector('text');
    });
  }

  /** Resolves an SVG element's screen scale, falling back to its rendered viewBox ratio.
   * @param {SVGElement} node SVG node whose transform is measured.
   * @param {SVGSVGElement} svg Owning SVG root used for the fallback measurement.
   * @returns {number} Positive scale from SVG user units to CSS pixels.
   */
  function screenScale(node,svg){
    if (node && typeof node.getScreenCTM === 'function') {
      const matrix = node.getScreenCTM();
      if (matrix) {
        const scale = Math.hypot(matrix.a,matrix.b);
        if (Number.isFinite(scale) && scale > 0) {
          return scale;
        }
      }
    }
    const bounds = svg.getBoundingClientRect();
    const viewBox = svg.viewBox && svg.viewBox.baseVal;
    if (viewBox && viewBox.width > 0 && bounds.width > 0) {
      return bounds.width / viewBox.width;
    }
    return 1;
  }

  /**
   * Finds the smallest visible SVG text size in CSS pixels, accounting for viewBox scaling.
   * @param {SVGSVGElement} svg Rendered source diagram.
   * @returns {number} Minimum displayed size, or Infinity if no text is visible.
   */
  function minimumTextSize(svg){
    let minimum = Infinity;
    svg.querySelectorAll('text').forEach(node => {
      if (node.isConnected === false) return;
      const style = getComputedStyle(node);
      if (node.textContent.trim() && style.display !== 'none' && style.visibility !== 'hidden') {
        const size = parseFloat(style.fontSize) * screenScale(node,svg);
        minimum = Math.min(minimum, size);
      }
    });
    return minimum;
  }

  /** Reads the shared diagram text minimum in screen pixels. @param {SVGSVGElement} svg Source graphic. @returns {number} CSS typography token. */
  function labelPixels(svg){
    return parseFloat(getComputedStyle(svg).getPropertyValue('--font-diagram'));
  }

  /** Clones HTML/SVG with independent IDs and local paint references.
   * @param {Element} source Original drawing. @param {string} prefix Unique snapshot namespace.
   * @returns {object} Clone, matching node arrays and reference-rewriting function.
   */
  function snapshotNodes(source, prefix){
    const clone = source.cloneNode(true);
    const originals = [source, ...source.querySelectorAll('*')];
    const copies = [clone, ...clone.querySelectorAll('*')];
    const ids = new Map();
    originals.forEach(node => {
      if (node.id) {
        ids.set(node.id, prefix + node.id);
      }
    });

    /** Rewrites paint/filter URL references to the snapshot's own definitions. @param {string} value SVG/CSS attribute value. @returns {string} Namespaced reference. */
    function reference(value){
      return value.replace(/url\(["']?[^#)]*#([^"')]+)["']?\)/g, (match, id) => {
        if (ids.has(id)) {
          return 'url(#' + ids.get(id) + ')';
        }
        return match;
      });
    }

    originals.forEach((original, index) => {
      const copy = copies[index];
      Array.from(copy.attributes).forEach(attribute => {
        let value = reference(attribute.value);
        if (attribute.name === 'id') {
          value = ids.get(attribute.value);
        } else if ((attribute.name === 'href' || attribute.name === 'xlink:href') && ids.has(value.slice(1))) {
          value = '#' + ids.get(value.slice(1));
        }
        copy.setAttribute(attribute.name, value);
      });
    });
    return {clone, originals, copies, reference};
  }

  /**
   * Clones a static diagram with unique references and readable text while preserving its geometry.
   * @param {SVGSVGElement} svg Current rendered source.
   * @param {string} prefix Unique namespace for cloned ids.
   * @returns {SVGSVGElement} Independent enlarged snapshot with at least 12px text.
   */
  function enlargedClone(svg, prefix){
    const {clone, originals, copies, reference} = snapshotNodes(svg, prefix);
    let minimum = Infinity;
    const rootScale = screenScale(svg,svg);
    const properties = ['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','paint-order','filter','clip-path','mask','font-family','font-size','font-weight','font-style','text-anchor','dominant-baseline','visibility','opacity','display'];
    originals.forEach((original, index) => {
      const copy = copies[index];
      const style = getComputedStyle(original);
      properties.forEach(property => {
        copy.style.setProperty(property, reference(style.getPropertyValue(property)));
      });
      copy.style.animation = 'none';
      if (original.tagName === 'text' && original.textContent.trim() && style.visibility !== 'hidden' && style.display !== 'none') {
        const relativeScale = screenScale(original,svg) / rootScale;
        minimum = Math.min(minimum, parseFloat(style.fontSize) * relativeScale);
      }
    });
    const viewBox = svg.viewBox.baseVal;
    // The SVG leaves its original container, so capture any opt-in background from it.
    const background = getComputedStyle(svg).getPropertyValue('--diagram-background').trim();
    if (background) {
      clone.style.background = background;
    }
    let scale = 1;
    if (Number.isFinite(minimum) && minimum > 0) {
      scale = Math.max(1, labelPixels(svg) / minimum);
    }
    clone.style.width = viewBox.width * scale + 'px';
    clone.style.height = viewBox.height * scale + 'px';
    clone.style.maxWidth = 'none';
    clone.style.maxHeight = 'none';
    clone.style.flexShrink = '0';
    // The figure supplies the frame; SVG padding/borders would shrink the viewBox scale below the text minimum.
    clone.style.boxSizing = 'content-box';
    clone.style.padding = '0';
    clone.style.border = '0';
    clone.removeAttribute('aria-hidden');
    clone.setAttribute('role', 'img');
    return clone;
  }

  /** Enlarges a frozen HTML solar-system snapshot, including nested body SVGs.
   * Captured layout and styles preserve positions across responsive breakpoints.
   * @param {HTMLElement} source Current solar-system disc. @param {string} prefix Unique snapshot namespace.
   * @returns {HTMLElement} Scrollable-stage content, scaled up to twice the source size.
   */
  function enlargedSolarClone(source, prefix){
    const {clone, originals, copies, reference} = snapshotNodes(source, prefix);
    const properties = ['position','left','top','right','bottom','width','height','margin','padding','box-sizing','border','border-radius','background','box-shadow','display','align-items','gap','flex-shrink','transform','transform-origin','z-index','overflow','color','font-family','font-size','font-weight','line-height','white-space','text-align','text-shadow','fill','stroke','stroke-width','opacity','visibility','clip-path','filter'];
    originals.forEach((original, index) => {
      const style = getComputedStyle(original);
      properties.forEach(property => copies[index].style.setProperty(property, reference(style.getPropertyValue(property))));
      copies[index].style.animation = 'none';
    });
    const size = source.getBoundingClientRect().width;
    const scale = Math.max(1.25, Math.min(2, 900 / size));
    const stage = document.getElementById('diagramSolarStageTemplate').content.firstElementChild.cloneNode(true);
    stage.style.width = size * scale + 'px';
    stage.style.height = size * scale + 'px';
    clone.style.position = 'absolute';
    clone.style.left = '0';
    clone.style.top = '0';
    clone.style.margin = '0';
    clone.style.width = size + 'px';
    clone.style.height = size + 'px';
    clone.style.maxWidth = 'none';
    clone.style.transformOrigin = '0 0';
    clone.style.transform = 'scale(' + scale + ')';
    stage.appendChild(clone);
    return stage;
  }

  /** Copies the complete monthly constellation, including its compass and HTML explanations.
   * @param {HTMLElement} card Monthly constellation card.
   * @param {string} prefix Unique namespace for snapshot identifiers.
   * @returns {DocumentFragment} Enlarged chart and its full accompanying content.
   */
  function enlargedConstellationMonth(card, prefix){
    const fragment = document.getElementById('diagramConstellationTemplate').content.cloneNode(true);
    const chart = fragment.querySelector('[data-diagram-constellation-chart]');
    const copy = fragment.querySelector('[data-diagram-constellation-copy]');
    const svg = card.querySelector('#constellationMap svg');
    if (svg) {
      chart.appendChild(enlargedClone(svg, prefix + 'chart-'));
    }
    for (const id of ['constellationSkyHint', 'constellationSummary', 'constellationLegend']) {
      const source = card.querySelector('#' + id);
      if (source) {
        copy.appendChild(snapshotNodes(source, prefix + id + '-').clone);
      }
    }
    return fragment;
  }

  /**
   * Adds retained enlargement controls to cards whose overview labels are too small.
   * Uses a modal snapshot so dense diagrams need no crowded labels or oversized dashboard cards.
   * @param {object} [options={}] Optional beforeOpen callback and annual wheel controller.
   * @returns {void}
   */
  function create(options = {}){
    const grid = document.querySelector('.grid');
    const dialog = document.getElementById('diagramDetailDialog');
    const title = document.getElementById('diagramDetailTitle');
    const hint = document.getElementById('diagramDetailHint');
    const content = document.getElementById('diagramDetailContent');
    const close = document.getElementById('diagramDetailClose');
    const back = document.getElementById('diagramDetailBack');
    const controls = new WeakMap();
    let frame = 0;
    let serial = 0;
    let opener = null;
    let activeLiveCard = null;
    let suppressHint = false;
    let yearDetail = null;
    let liveObservers = [];
    let liveCleanups = [];
    let liveSyncFrame = 0;

    /** Stops live SVG mirroring when the expanded dialog closes. No parameters. @returns {void} */
    function stopLiveMirroring(){
      liveObservers.forEach(observer => observer.disconnect());
      liveObservers = [];
      liveCleanups.forEach(cleanup => cleanup());
      liveCleanups = [];
      if (liveSyncFrame) window.cancelAnimationFrame(liveSyncFrame);
      liveSyncFrame = 0;
    }

    /** Mirrors programmatic slider and playback updates while a live dialog is open. No parameters. @returns {void} */
    function syncLiveControls(){
      if (!dialog.open) {
        liveSyncFrame = 0;
        return;
      }
      const liveRange = content.querySelector('[data-live-range]');
      const livePlay = content.querySelector('[data-live-play]');
      const card = activeLiveCard;
      if (liveRange && card) {
        const sourceRange = card.querySelector('input[type="range"]');
        const sourcePlay = card.querySelector('[data-dance-play], [data-three-body-play]');
        if (sourceRange && liveRange.value !== sourceRange.value) liveRange.value = sourceRange.value;
        if (sourcePlay && livePlay) {
          if (livePlay.textContent !== sourcePlay.textContent) livePlay.textContent = sourcePlay.textContent;
          const pressed = sourcePlay.getAttribute('aria-pressed') || 'false';
          if (livePlay.getAttribute('aria-pressed') !== pressed) livePlay.setAttribute('aria-pressed',pressed);
        }
      }
      liveSyncFrame = window.requestAnimationFrame(syncLiveControls);
    }

    /** Builds a pair of enlarged, live-synchronized graphics with duplicate slider and play controls.
     * @param {HTMLElement} card Source card whose diagrams and controls are mirrored.
     * @returns {DocumentFragment|null} Expanded live view, or null when the card lacks matching controls.
     */
    function liveDiagramView(card){
      const sourceRange = card.querySelector('input[type="range"]');
      const sourcePlay = card.querySelector('[data-dance-play], [data-three-body-play]');
      const sources = diagrams(card);
      if (!sourceRange || !sourcePlay || sources.length === 0) return null;
      const fragment = document.getElementById('diagramLiveTemplate').content.cloneNode(true);
      const root = fragment.querySelector('.diagram-live-view');
      const graphics = root.querySelector('.diagram-live-graphics');
      sources.forEach((initialSource, index) => {
        let source = initialSource;
        const figure = document.createElement('figure');
        const caption = document.createElement('figcaption');
        const sourceFigure = source.closest('figure');
        let sourceCaption = null;
        if (sourceFigure) {
          sourceCaption = sourceFigure.querySelector('figcaption');
        }
        if (sourceCaption) {
          caption.textContent = sourceCaption.textContent;
        } else {
          caption.textContent = source.getAttribute('aria-label') || card.querySelector('.group-title').textContent;
        }
        serial += 1;
        let snapshot = snapshotNodes(source,'diagram-live-' + serial + '-');
        let currentCopy = snapshot.clone;
        currentCopy.classList.add('diagram-live-svg');
        figure.append(caption,currentCopy);
        graphics.appendChild(figure);
        let originals = [source, ...source.querySelectorAll('*')];
        let copies = [currentCopy, ...currentCopy.querySelectorAll('*')];
        /** Reattaches pointer forwarding after a mirrored SVG is replaced. No parameters. @returns {void} */
        const bindCopyEvents = () => {
          ['pointerdown','pointermove','pointerup','pointercancel'].forEach(eventName => {
            currentCopy.addEventListener(eventName,forwardPointer);
          });
        };
        /** Rebuilds the enlarged SVG from the current source and restores its interactive handlers. No parameters. @returns {void} */
        const rebuildCurrentCopy = () => {
          serial += 1;
          snapshot = snapshotNodes(source,'diagram-live-' + serial + '-');
          const replacement = snapshot.clone;
          replacement.classList.add('diagram-live-svg');
          currentCopy.replaceWith(replacement);
          currentCopy = replacement;
          originals = [source, ...source.querySelectorAll('*')];
          copies = [replacement, ...replacement.querySelectorAll('*')];
          bindCopyEvents();
        };
        const mirror = new MutationObserver(records => {
          let rebuild = false;
          records.forEach(record => {
            if (record.type === 'childList') {
              rebuild = true;
              return;
            }
            const nodeIndex = originals.indexOf(record.target);
            if (nodeIndex < 0 || !copies[nodeIndex]) return;
            if (record.type === 'attributes') {
              const attribute = record.attributeName;
              if (attribute === 'id') return;
              if (record.target.hasAttribute(attribute)) copies[nodeIndex].setAttribute(attribute,snapshot.reference(record.target.getAttribute(attribute)));
              else copies[nodeIndex].removeAttribute(attribute);
            } else if (record.type === 'characterData') {
              copies[nodeIndex].textContent = record.target.textContent;
            }
          });
          if (rebuild) {
            rebuildCurrentCopy();
          }
        });
        let pointerSession = null;
        /** Forwards popup interactions using the SVG transform captured at pointer-down.
         * @param {PointerEvent} event Pointer event from the enlarged diagram.
         * @returns {void} No value; matching controls receive the corresponding scene-local pointer event.
         */
        const forwardPointer = event => {
          let destination = source;
          if (event.type === 'pointerdown') {
            const bodyCopy = event.target.closest('[data-user-body-key]');
            const velocityCopy = event.target.closest('[data-velocity-arrow]');
            if (bodyCopy) {
              const bodyKey = bodyCopy.getAttribute('data-user-body-key');
              const matchingBodies = Array.from(source.querySelectorAll('[data-user-body-key]'));
              destination = matchingBodies.find(body => body.getAttribute('data-user-body-key') === bodyKey);
            } else if (velocityCopy) {
              const bodyIndex = velocityCopy.getAttribute('data-body-index');
              const matchingArrows = Array.from(source.querySelectorAll('[data-velocity-arrow]'));
              const matchingArrow = matchingArrows.find(arrow => arrow.getAttribute('data-body-index') === bodyIndex);
              if (matchingArrow) {
                destination = matchingArrow.querySelector('[data-velocity-handle]');
              }
            } else {
              return;
            }
            if (!destination) return;
          }
          const cloneMatrix = currentCopy.getScreenCTM();
          if (event.type === 'pointerdown') {
            pointerSession = {pointerId:event.pointerId,screenToScene:null};
            if (cloneMatrix) {
              pointerSession.screenToScene = cloneMatrix.inverse();
            }
          }
          if (pointerSession && pointerSession.pointerId !== event.pointerId) return;
          let scenePoint = null;
          let screenToScene = null;
          if (pointerSession) {
            screenToScene = pointerSession.screenToScene;
          } else if (cloneMatrix) {
            screenToScene = cloneMatrix.inverse();
          }
          if (screenToScene) {
            const point = currentCopy.createSVGPoint();
            point.x = event.clientX;
            point.y = event.clientY;
            const localPoint = point.matrixTransform(screenToScene);
            scenePoint = {x:localPoint.x,y:localPoint.y};
          }
          const forwarded = new window.PointerEvent(event.type,{
            bubbles:true,
            cancelable:true,
            pointerId:event.pointerId,
            pointerType:event.pointerType,
            clientX:event.clientX,
            clientY:event.clientY,
            buttons:event.buttons
          });
          if (event.type === 'pointerdown') {
            try {
              currentCopy.setPointerCapture(event.pointerId);
            } catch (error) {
              // Some synthetic browser events cannot own native pointer capture.
            }
          }
          destination.dispatchEvent(forwarded);
          if (forwarded.defaultPrevented) event.preventDefault();
          if (event.type === 'pointerup' || event.type === 'pointercancel') {
            pointerSession = null;
          }
        };
        bindCopyEvents();
        const sourceReplacementObserver = new MutationObserver(() => {
          const currentSources = diagrams(card);
          const replacementSource = currentSources[index];
          if (!replacementSource || replacementSource === source) return;
          mirror.disconnect();
          source = replacementSource;
          rebuildCurrentCopy();
          mirror.observe(source,{attributes:true,childList:true,characterData:true,subtree:true});
        });
        sourceReplacementObserver.observe(card,{childList:true,subtree:true});
        liveCleanups.push(() => {
          sourceReplacementObserver.disconnect();
          mirror.disconnect();
          ['pointerdown','pointermove','pointerup','pointercancel'].forEach(eventName => {
            currentCopy.removeEventListener(eventName,forwardPointer);
          });
        });
        mirror.observe(source,{attributes:true,childList:true,characterData:true,subtree:true});
        liveObservers.push(mirror);
      });
      const liveRange = root.querySelector('[data-live-range]');
      liveRange.min = sourceRange.min;
      liveRange.max = sourceRange.max;
      liveRange.step = sourceRange.step;
      liveRange.value = sourceRange.value;
      liveRange.setAttribute('aria-label',sourceRange.getAttribute('aria-label') || 'Timeline');
      liveRange.addEventListener('input',() => {
        sourceRange.value = liveRange.value;
        sourceRange.dispatchEvent(new Event('input',{bubbles:true}));
      });
      const syncRange = () => { liveRange.value = sourceRange.value; };
      sourceRange.addEventListener('input',syncRange);
      liveCleanups.push(() => sourceRange.removeEventListener('input',syncRange));
      const livePlay = root.querySelector('[data-live-play]');
      livePlay.textContent = sourcePlay.textContent;
      livePlay.setAttribute('aria-pressed',sourcePlay.getAttribute('aria-pressed') || 'false');
      livePlay.addEventListener('click',() => sourcePlay.click());
      const playObserver = new MutationObserver(() => {
        livePlay.textContent = sourcePlay.textContent;
        livePlay.setAttribute('aria-pressed',sourcePlay.getAttribute('aria-pressed') || 'false');
      });
      playObserver.observe(sourcePlay,{childList:true,characterData:true,attributes:true,subtree:true});
      liveObservers.push(playObserver);
      return fragment;
    }

    /** Shows reading instructions only when the open diagram actually needs scrolling.
     * No parameters. @returns {void}
     */
    function updateHint(){
      if (!dialog.open || yearDetail) {
        return;
      }
      const overflows = content.scrollWidth > content.clientWidth + 1
        || content.scrollHeight > content.clientHeight + 1;
      hint.hidden = suppressHint || !overflows;
      if (hint.hidden) {
        dialog.removeAttribute('aria-describedby');
      } else {
        dialog.setAttribute('aria-describedby', hint.id);
      }
    }

    /** Returns copy for the active document language. No parameters. @returns {object} Shared translation pack. */
    function labels(){
      return window.PLANETENUHR_TRANSLATIONS[document.documentElement.lang] || window.PLANETENUHR_TRANSLATIONS.en;
    }

    /** Releases app-specific pending viewport restoration before pointer or keyboard activation.
     * No parameters. @returns {void}
     */
    function prepareInteraction(){
      if (typeof options.beforeOpen === 'function') options.beforeOpen();
    }

    /** Switches the open modal from the annual wheel to the shared constellation detail view.
     * @param {SVGElement} selection Activated control in the enlarged wheel.
     * @param {object} detail Rendered view, scroll container, title and hint ID. @returns {void}
     */
    function showYearDetails(selection, detail){
      yearDetail = {
        view:detail.view,
        home:detail.view.parentElement,
        title:title.textContent,
        left:content.scrollLeft,
        top:content.scrollTop,
        dialogTop:dialog.scrollTop,
        selection
      };
      title.textContent = detail.name;
      title.hidden = false;
      content.hidden = true;
      back.hidden = false;
      content.after(detail.view);
      dialog.setAttribute('aria-describedby', detail.hintId);
      detail.scroll.scrollTop = 0;
      dialog.scrollTop = 0;
      title.focus({preventScroll:true});
    }

    /** Returns the shared detail markup to its standalone dialog and shows the wheel viewport.
     * No parameters. @returns {void}
     */
    function releaseYearDetails(){
      if (!yearDetail) return;
      yearDetail.home.appendChild(yearDetail.view);
      title.textContent = yearDetail.title;
      title.hidden = true;
      back.hidden = true;
      content.hidden = false;
      dialog.removeAttribute('aria-describedby');
      yearDetail = null;
    }

    /** Returns to the same zoomed wheel position and selected control.
     * No parameters. @returns {void}
     */
    function backToYearWheel(){
      if (!yearDetail) return;
      const {left, top, dialogTop, selection} = yearDetail;
      releaseYearDetails();
      content.scrollLeft = left;
      content.scrollTop = top;
      dialog.scrollTop = dialogTop;
      selection.focus({preventScroll:true});
    }

    /** Opens a static snapshot of the card's current diagrams. @param {HTMLElement} card Source card. @returns {void} */
    function open(card){
      prepareInteraction();
      releaseYearDetails();
      opener = controls.get(card) || null;
      activeLiveCard = card;
      const copy = labels();
      const isConstellationYear = card.dataset.helpKey === 'constellation_year';
      const isConstellationMonth = card.dataset.helpKey === 'constellation_month';
      suppressHint = isConstellationYear;
      title.textContent = card.querySelector('.group-title').textContent;
      title.hidden = isConstellationYear;
      hint.textContent = copy.diagram_hint;
      hint.hidden = true;
      if (isConstellationYear) {
        dialog.removeAttribute('aria-describedby');
      } else {
        dialog.setAttribute('aria-describedby', hint.id);
      }
      close.textContent = copy.diagram_close;
      back.textContent = copy.constellation_year_back;
      const fragment = document.createDocumentFragment();
      const isLiveCard = card.dataset.helpKey === 'planetary_dances' || card.dataset.helpKey === 'three_body';
      let liveView = null;
      if (isLiveCard) {
        liveView = liveDiagramView(card);
      }
      if (liveView) {
        hint.textContent = copy.diagram_live_hint;
        fragment.appendChild(liveView);
      } else if (isConstellationMonth) {
        serial += 1;
        fragment.appendChild(enlargedConstellationMonth(card, 'diagram-detail-' + serial + '-'));
      } else {
        diagrams(card).forEach(svg => {
          const figure = document.getElementById('diagramFigureTemplate').content.cloneNode(true);
          serial += 1;
          let enlarged;
          if (svg.id === 'solarSystem') {
            enlarged = enlargedSolarClone(svg, 'diagram-detail-' + serial + '-');
          } else {
            enlarged = enlargedClone(svg, 'diagram-detail-' + serial + '-');
          }
          enlarged.setAttribute('role', 'img');
          enlarged.setAttribute('aria-label', card.querySelector('.group-title').textContent);
          if (isConstellationYear && options.constellationYear) {
            options.constellationYear.connectEnlargedWheel(enlarged, showYearDetails);
          }
          figure.querySelector('figure').appendChild(enlarged);
          fragment.appendChild(figure);
        });
      }
      content.replaceChildren(fragment);
      content.scrollTop = 0;
      content.scrollLeft = 0;
      dialog.showModal();
      if (liveView) liveSyncFrame = window.requestAnimationFrame(syncLiveControls);
      updateHint();
      const firstFigure = content.firstElementChild;
      if (firstFigure) {
        content.scrollLeft = Math.max(0, (firstFigure.offsetWidth - content.clientWidth) / 2);
        if (!isConstellationMonth) {
          content.scrollTop = Math.max(0, (firstFigure.offsetHeight - content.clientHeight) / 2);
        }
      }
      hint.hidden = !liveView;
    }

    /** Updates retained controls after diagram rendering or a viewport/language change. No parameters. @returns {void} */
    function refresh(){
      frame = 0;
      const copy = labels();
      grid.querySelectorAll('.display-container[data-help-key]').forEach(card => {
        const sources = diagrams(card);
        const needed = sources.some(svg => svg.id === 'solarSystem' || minimumTextSize(svg) < labelPixels(svg) - 0.5);
        let button = controls.get(card);
        if (needed && !button) {
          button = document.getElementById('diagramOpenTemplate').content.cloneNode(true).querySelector('button');
          // Keep pointer activation stable; the dialog manages focus explicitly.
          button.addEventListener('pointerdown', event => {
            prepareInteraction();
            event.preventDefault();
          });
          button.addEventListener('click', () => open(card));
          let drawing = sources[0];
          while (drawing.parentElement !== card) {
            drawing = drawing.parentElement;
          }
          drawing.after(button);
          controls.set(card, button);
        }
        if (button) {
          if (button.textContent !== copy.diagram_open) {
            button.textContent = copy.diagram_open;
          }
          button.hidden = !needed;
        }
      });
      updateHint();
    }

    /** Batches mutation and resize notifications without writing during observer delivery. No parameters. @returns {void} */
    function schedule(){
      if (!frame) {
        frame = requestAnimationFrame(refresh);
      }
    }

    close.addEventListener('click', () => dialog.close());
    back.addEventListener('click', backToYearWheel);
    dialog.addEventListener('cancel', event => {
      if (yearDetail) {
        event.preventDefault();
        backToYearWheel();
      }
    });
    dialog.addEventListener('close', () => {
      // A queued close event may arrive after the user has already reopened it.
      if (dialog.open) return;
      releaseYearDetails();
      stopLiveMirroring();
      content.replaceChildren();
      activeLiveCard = null;
      if (opener && opener.isConnected) opener.focus({preventScroll:true});
      opener = null;
    });
    new MutationObserver(schedule).observe(grid, {childList:true,subtree:true});
    window.addEventListener('resize', schedule);
    schedule();
  }

  return { create, minimumTextSize, enlargedClone };
})();
