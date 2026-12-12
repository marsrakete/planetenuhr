window.PLANETENUHR_THREE_BODY_CARD = (() => {
  'use strict';

  const maximumTrailPoints = 1200;
  const playbackTimeUnitsPerSecond = 1.4;
  const automaticViewMargin = 1.15;

  /** Loads the reusable card template and mounts the selected simulation controls.
   * @param {object} options Slot, scenario config, translations, simulation model and layout callback.
   * @returns {Promise<HTMLElement|null>} Mounted card, or null when the slot is absent.
   */
  async function mount(options){
    const slot = options.slot;
    if (!slot) {
      return null;
    }
    const document = slot.ownerDocument;
    const view = document.defaultView;
    const response = await view.fetch(slot.dataset.templateUrl,{mode:'same-origin'});
    if (!response.ok) {
      throw new Error('Three-body card template HTTP ' + response.status);
    }
    const templateDocument = document.createElement('template');
    templateDocument.innerHTML = await response.text();
    const cardTemplate = templateDocument.content.querySelector('#threeBodyCardTemplate');
    const sceneTemplate = templateDocument.content.querySelector('#threeBodySceneTemplate');
    const particleTemplate = templateDocument.content.querySelector('#threeBodyParticleTemplate');
    const velocityTemplate = templateDocument.content.querySelector('#threeBodyVelocityTemplate');
    if (!cardTemplate || !sceneTemplate || !particleTemplate || !velocityTemplate) {
      throw new Error('Three-body card templates are incomplete.');
    }
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const scenarios = options.configuration.scenarios;
    const scenarioButtons = Array.from(card.querySelectorAll('[data-scenario]'));
    const mainFigure = card.querySelector('[data-three-body-main-figure]');
    const mainHost = card.querySelector('[data-three-body-main-scene]');
    const comparison = card.querySelector('[data-three-body-comparison]');
    const originalHost = card.querySelector('[data-three-body-original-scene]');
    const perturbedHost = card.querySelector('[data-three-body-perturbed-scene]');
    const range = card.querySelector('[data-three-body-range]');
    const timeOutput = card.querySelector('[data-three-body-time]');
    const playButton = card.querySelector('[data-three-body-play]');
    const backButton = card.querySelector('[data-three-body-step-back]');
    const forwardButton = card.querySelector('[data-three-body-step-forward]');
    const resetButton = card.querySelector('[data-three-body-reset]');
    const disturberSelect = card.querySelector('[data-three-body-disturber-type]');
    const disturberAddButton = card.querySelector('[data-three-body-disturber-add]');
    const disturberResetButton = card.querySelector('[data-three-body-disturber-reset]');
    const zeroMomentumButton = card.querySelector('[data-three-body-zero-momentum]');
    const disturberList = card.querySelector('[data-three-body-disturber-list]');
    const focusNote = card.querySelector('[data-three-body-focus-note]');
    const simulations = new Map();
    const addedBodiesByScenario = new Map();
    const editedBodiesByScenario = new Map();
    let activeRuns = [];
    let activeScenes = [];
    let activeScenario = null;
    let activeUserBodyKeys = new Set();
    let displayedViewRadius = 1;
    let targetViewRadius = 1;
    let cameraAnimationFrame = 0;
    let cameraPreviousFrameTime = 0;
    let dragState = null;
    let frameIndex = 0;
    let playing = false;
    let animationFrame = 0;
    let previousFrameTime = 0;
    let timeRemainder = 0;

    /** Finds the immutable scenario record by its stable key.
     * @param {string} key Scenario key from a preview button.
     * @returns {object|null} Matching scenario or null for unknown keys.
     */
    function findScenario(key){
      const scenario = scenarios.find(item => item.key === key);
      if (scenario) {
        return scenario;
      }
      return null;
    }

    /** Returns the editable added-body records for a scenario, creating its empty list when needed.
     * @param {string} scenarioKey Stable scenario identifier.
     * @returns {object[]} Mutable user-added model bodies for that scenario.
     */
    function addedBodies(scenarioKey){
      if (!addedBodiesByScenario.has(scenarioKey)) {
        addedBodiesByScenario.set(scenarioKey,[]);
      }
      return addedBodiesByScenario.get(scenarioKey);
    }

    /** Builds a private scenario copy containing its current user-added bodies.
     * @param {object} scenario Base scenario definition.
     * @param {object[]} extras Added model bodies.
     * @returns {object} Independent simulation input with all active bodies.
     */
    function scenarioWithExtras(scenario,extras){
      let sourceBodies = scenario.bodies;
      if (editedBodiesByScenario.has(scenario.key)) {
        sourceBodies = editedBodiesByScenario.get(scenario.key);
      }
      const bodies = sourceBodies.map(body => ({...body}));
      extras.forEach(body => bodies.push({...body}));
      return {...scenario,bodies};
    }

    /** Creates model coordinates and a tangential velocity for a randomly placed perturbing body.
     * @param {object} scenario Active base scenario.
     * @param {object[]} currentExtras Bodies already added to this scenario.
     * @param {object} type Configured mass class and color for the new body.
     * @param {number} serial Unique body number within its visual category.
     * @returns {object} New perturbing body in scenario model coordinates.
     */
    function createRandomDisturber(scenario,currentExtras,type,serial){
      const minimumRadius = Math.max(0.35,scenario.viewRadius * 0.22);
      const maximumRadius = Math.max(minimumRadius + 0.15,scenario.viewRadius * 0.68);
      let candidate = null;
      for (let attempt = 0; attempt < 48; attempt += 1) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(minimumRadius * minimumRadius
          + Math.random() * (maximumRadius * maximumRadius - minimumRadius * minimumRadius));
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const overlapsBase = scenario.bodies.some(body => Math.hypot(body.x - x,body.y - y) < 0.45);
        const overlapsAdded = currentExtras.some(body => Math.hypot(body.x - x,body.y - y) < 0.55);
        candidate = {x,y,angle,radius};
        if (!overlapsBase && !overlapsAdded) break;
      }
      const totalMass = scenario.bodies.reduce((sum,body) => sum + body.mass,type.mass)
        + currentExtras.reduce((sum,body) => sum + body.mass,0);
      const speed = 0.48 * Math.sqrt(options.configuration.gravitationalConstant * totalMass / candidate.radius);
      return {
        key:type.symbol + serial,
        typeKey:type.key,
        mass:type.mass,
        color:type.color,
        x:candidate.x,
        y:candidate.y,
        vx:-Math.sin(candidate.angle) * speed,
        vy:Math.cos(candidate.angle) * speed
      };
    }

    /** Renders the selected scenario's added-body chips and availability controls.
     * @param {object} scenario Active base scenario.
     * @returns {void}
     */
    function renderAddedBodies(scenario){
      const extras = addedBodies(scenario.key);
      const listTemplate = templateDocument.content.querySelector('#threeBodyAddedBodyTemplate');
      const fragment = document.createDocumentFragment();
      extras.forEach(body => {
        const type = options.configuration.disturbers.find(item => item.key === body.typeKey);
        const name = options.copy['three_body_disturber_' + body.typeKey];
        const item = listTemplate.content.firstElementChild.cloneNode(true);
        item.querySelector('[data-added-body-name]').textContent = name + ' · ' + body.key;
        const removeButton = item.querySelector('[data-added-body-remove]');
        removeButton.textContent = '×';
        removeButton.setAttribute('aria-label',options.copy.three_body_disturber_remove.replace('{body}',name + ' ' + body.key));
        removeButton.addEventListener('click',() => removeDisturber(body.key));
        item.style.setProperty('--added-body-color',type.color);
        fragment.appendChild(item);
      });
      disturberList.replaceChildren(fragment);
      const isAtLimit = extras.length >= options.configuration.maximumAddedBodies;
      disturberAddButton.disabled = isAtLimit;
      disturberSelect.disabled = isAtLimit;
      disturberResetButton.disabled = extras.length === 0;
    }

    /** Recalculates the active scenario after an added body or its initial position changes.
     * @param {number} frame Frame index to restore after recalculation.
     * @returns {void}
     */
    function rebuildActiveScenario(frame){
      if (!activeScenario) return;
      pause();
      const extras = addedBodies(activeScenario.key);
      const scenario = scenarioWithExtras(activeScenario,extras);
      const primaryRun = options.model.simulate(scenario,options.configuration);
      activeRuns = [primaryRun];
      if (scenario.comparisonVelocityDelta) {
        activeRuns.push(options.model.simulate(scenario,options.configuration,scenario.comparisonVelocityDelta));
      }
      simulations.delete(activeScenario.key);
      activeUserBodyKeys = new Set(extras.map(body => body.key));
      updateScenarioReadouts(activeScenario);
      renderAddedBodies(activeScenario);
      createActiveScenes(activeScenario);
      range.max = String(activeRuns[0].states.length - 1);
      range.value = String(Math.min(frame,activeRuns[0].states.length - 1));
      renderFrame(frame);
    }

    /** Adds one randomly positioned body of the selected mass class to the active scenario.
     * No parameters. @returns {void}
     */
    function addDisturber(){
      if (!activeScenario) return;
      const extras = addedBodies(activeScenario.key);
      if (extras.length >= options.configuration.maximumAddedBodies) return;
      const type = options.configuration.disturbers.find(item => item.key === disturberSelect.value);
      if (!type) return;
      let nextSerial = 1;
      while (extras.some(body => body.key === type.symbol + nextSerial)) {
        nextSerial += 1;
      }
      extras.push(createRandomDisturber(activeScenario,extras,type,nextSerial));
      rebuildActiveScenario(0);
    }

    /** Removes one added body from the active scenario.
     * @param {string} key Added-body identifier.
     * @returns {void}
     */
    function removeDisturber(key){
      if (!activeScenario) return;
      const extras = addedBodies(activeScenario.key);
      const remaining = extras.filter(body => body.key !== key);
      addedBodiesByScenario.set(activeScenario.key,remaining);
      rebuildActiveScenario(0);
    }

    /** Removes all added bodies from the active scenario and restores its configured start.
     * No parameters. @returns {void}
     */
    function resetDisturbers(){
      if (!activeScenario) return;
      addedBodiesByScenario.set(activeScenario.key,[]);
      rebuildActiveScenario(0);
    }

    /** Formats a localized simulation time and replaces the card's readout.
     * @param {number} frame Current stored trajectory index.
     * @returns {void}
     */
    function updateTimeReadout(frame){
      const currentTime = frame * activeRuns[0].step;
      const formattedTime = new Intl.NumberFormat(options.language,{maximumFractionDigits:2}).format(currentTime);
      timeOutput.textContent = options.copy.three_body_time.replace('{time}',formattedTime);
      range.value = String(frame);
    }

    /** Sets both the button wording and its accessible playback state.
     * @returns {void}
     */
    function updatePlaybackButton(){
      let label = options.copy.three_body_play;
      if (playing) {
        label = options.copy.three_body_pause;
      }
      playButton.textContent = label;
      playButton.setAttribute('aria-pressed',String(playing));
    }

    /** Pauses the animation and cancels its pending browser frame.
     * @returns {void}
     */
    function pause(){
      playing = false;
      previousFrameTime = 0;
      timeRemainder = 0;
      if (animationFrame) {
        view.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      updatePlaybackButton();
    }

    /** Smoothly returns the camera toward the current frame's smaller target radius.
     * @param {number} timestamp High-resolution animation-frame timestamp.
     * @returns {void}
     */
    function animateCamera(timestamp){
      cameraAnimationFrame = 0;
      advanceCamera(timestamp);
      activeScenes.forEach(scene => renderScene(scene,frameIndex,displayedViewRadius,scene.cameraCenter));
      if (!playing && cameraIsMoving()) {
        cameraAnimationFrame = view.requestAnimationFrame(animateCamera);
      }
    }

    /** Advances the displayed zoom and scene centers toward their current camera targets.
     * @param {number} timestamp High-resolution animation-frame timestamp.
     * @returns {void}
     */
    function advanceCamera(timestamp){
      if (!cameraPreviousFrameTime) {
        cameraPreviousFrameTime = timestamp;
      }
      const elapsed = timestamp - cameraPreviousFrameTime;
      cameraPreviousFrameTime = timestamp;
      const blend = 1 - Math.exp(-elapsed / 140);
      displayedViewRadius += (targetViewRadius - displayedViewRadius) * blend;
      if (Math.abs(targetViewRadius - displayedViewRadius) < 0.01) {
        displayedViewRadius = targetViewRadius;
      }
      activeScenes.forEach(scene => {
        scene.cameraCenter.x += (scene.targetCameraCenter.x - scene.cameraCenter.x) * blend;
        scene.cameraCenter.y += (scene.targetCameraCenter.y - scene.cameraCenter.y) * blend;
        if (Math.abs(scene.targetCameraCenter.x - scene.cameraCenter.x) < 0.001) {
          scene.cameraCenter.x = scene.targetCameraCenter.x;
        }
        if (Math.abs(scene.targetCameraCenter.y - scene.cameraCenter.y) < 0.001) {
          scene.cameraCenter.y = scene.targetCameraCenter.y;
        }
      });
      let radiusRequiredForVisibleCore = 0;
      activeScenes.forEach(scene => {
        if (scene.focusBodyIndices) {
          const currentState = scene.run.states[frameIndex];
          const extent = options.model.measureFrameExtent(currentState,scene.focusBodyIndices,scene.cameraCenter);
          radiusRequiredForVisibleCore = Math.max(radiusRequiredForVisibleCore,extent * automaticViewMargin);
        }
      });
      if (radiusRequiredForVisibleCore > displayedViewRadius) {
        displayedViewRadius = radiusRequiredForVisibleCore;
      }
      if (!cameraIsMoving()) {
        cameraPreviousFrameTime = 0;
      }
    }

    /** Reports whether any camera center or its shared zoom still needs adjustment.
     * @returns {boolean} True when at least one camera value has not reached its target.
     */
    function cameraIsMoving(){
      if (Math.abs(targetViewRadius - displayedViewRadius) >= 0.01) {
        return true;
      }
      return activeScenes.some(scene => Math.abs(scene.targetCameraCenter.x - scene.cameraCenter.x) >= 0.001
        || Math.abs(scene.targetCameraCenter.y - scene.cameraCenter.y) >= 0.001);
    }

    /** Starts a separate camera animation when the system's current extent shrinks.
     * @returns {void}
     */
    function scheduleCameraReturn(){
      if (playing) {
        return;
      }
      if (!cameraAnimationFrame) {
        cameraPreviousFrameTime = 0;
        cameraAnimationFrame = view.requestAnimationFrame(animateCamera);
      }
    }

    /** Cancels any pending camera animation before replacing the active scenes.
     * @returns {void}
     */
    function cancelCameraAnimation(){
      if (cameraAnimationFrame) {
        view.cancelAnimationFrame(cameraAnimationFrame);
        cameraAnimationFrame = 0;
      }
      cameraPreviousFrameTime = 0;
    }

    /** Maps model coordinates into the fixed, readable SVG plot area.
     * @param {number} x Horizontal model position.
     * @param {number} y Vertical model position.
     * @param {number} radius Configured half-width of the scenario's world.
     * @returns {{x:number,y:number}} SVG coordinates centered on the scene.
     */
    function plotPoint(x,y,radius,center){
      const scale = 132 / radius;
      return {x:210 + (x - center.x) * scale,y:155 - (y - center.y) * scale};
    }

    /** Clones an SVG scene and one abstract particle group per simulated body.
     * @param {HTMLElement} host Figure scene container.
     * @param {object} run Precomputed trajectory from the gravity model.
     * @param {number} radius Scenario view radius.
     * @param {string} ariaLabel Accessible description for the graphic.
     * @returns {{svg:SVGElement,particles:object[],run:object,radius:number,escapeInfo:object|null}} Scene nodes and camera data used by frame updates.
     */
    function createScene(host,run,radius,ariaLabel){
      const svg = sceneTemplate.content.firstElementChild.cloneNode(true);
      svg.setAttribute('aria-label',ariaLabel);
      const horizontalAxis = svg.querySelector('[data-three-body-horizontal-axis]');
      const verticalAxis = svg.querySelector('[data-three-body-vertical-axis]');
      const originMarker = svg.querySelector('[data-three-body-origin]');
      const particleLayer = svg.querySelector('[data-three-body-particles]');
      const velocityLayer = svg.querySelector('[data-three-body-velocities]');
      const maximumMass = Math.max(...run.bodies.map(item => item.mass));
      const particles = run.bodies.map((body,index) => {
        const group = particleTemplate.content.querySelector('g.three-body-particle').cloneNode(true);
        group.setAttribute('data-body-index',String(index));
        if (activeUserBodyKeys.has(body.key)) {
          group.setAttribute('data-user-body-key',body.key);
        }
        const path = group.querySelector('[data-particle-path]');
        const disc = group.querySelector('[data-particle-disc]');
        const highlight = group.querySelector('[data-particle-highlight]');
        const letter = group.querySelector('[data-particle-letter]');
        const velocityGroup = velocityTemplate.content.querySelector('g[data-velocity-arrow]').cloneNode(true);
        const velocityShaft = velocityGroup.querySelector('[data-velocity-shaft]');
        const velocityHead = velocityGroup.querySelector('[data-velocity-head]');
        const velocityHandle = velocityGroup.querySelector('[data-velocity-handle]');
        velocityGroup.setAttribute('data-body-index',String(index));
        velocityHandle.setAttribute('aria-label',options.copy.three_body_velocity_arrow.replace('{body}',body.key));
        let bodyRadius = 9 * Math.sqrt(body.mass / maximumMass);
        if (bodyRadius < 4.5) {
          bodyRadius = 4.5;
        }
        if (bodyRadius > 10) {
          bodyRadius = 10;
        }
        path.setAttribute('stroke',body.color);
        disc.setAttribute('fill',body.color);
        disc.setAttribute('r',String(bodyRadius));
        highlight.setAttribute('r',String(Math.max(1.7,bodyRadius * 0.24)));
        letter.textContent = body.key;
        velocityLayer.appendChild(velocityGroup);
        particleLayer.appendChild(group);
        return {body,index,path,disc,highlight,letter,radius:bodyRadius,velocityGroup,velocityShaft,velocityHead,velocityHandle};
      });
      const maximumExtentByFrame = [];
      run.states.forEach((state,frame) => {
        maximumExtentByFrame[frame] = options.model.measureFrameExtent(state);
      });
      const escapeInfo = options.model.findPermanentEscape(run,radius);
      host.replaceChildren(svg);
      svg.addEventListener('pointerdown',onScenePointerDown);
      svg.addEventListener('pointermove',onScenePointerMove);
      svg.addEventListener('pointerup',onScenePointerUp);
      svg.addEventListener('pointercancel',onScenePointerUp);
      svg.addEventListener('keydown',onSceneKeyDown);
      return {
        svg,
        particles,
        run,
        radius,
        horizontalAxis,
        verticalAxis,
        originMarker,
        maximumExtentByFrame,
        escapeInfo,
        cameraCenter:{x:0,y:0},
        targetCameraCenter:{x:0,y:0},
        focusBodyIndices:null
      };
    }

    /** Converts a pointer's screen location to the scene SVG coordinate system.
     * @param {PointerEvent} event Pointer event from a simulation SVG.
     * @param {SVGSVGElement} svg Scene root.
     * @returns {{x:number,y:number}|null} Local SVG point or null when no transform is available.
     */
    function scenePointFromPointer(event,svg){
      if (event.scenePoint) {
        return {x:event.scenePoint.x,y:event.scenePoint.y};
      }
      const matrix = svg.getScreenCTM();
      if (!matrix) return null;
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const local = point.matrixTransform(matrix.inverse());
      return {x:local.x,y:local.y};
    }

    /** Converts a plot coordinate to the current model coordinate scale.
     * @param {{x:number,y:number}} point Local SVG point.
     * @param {number} radius Current world radius for the drawing.
     * @returns {{x:number,y:number}} Initial model coordinate.
     */
    function scenePointToModel(point,radius,center){
      return {
        x:(point.x - 210) * radius / 132 + center.x,
        y:(155 - point.y) * radius / 132 + center.y
      };
    }

    /** Begins dragging only when the pointer lands on a user-added body.
     * @param {PointerEvent} event Pointer-down event.
     * @returns {void}
     */
    function onScenePointerDown(event){
      const arrow = event.target.closest('[data-velocity-arrow]');
      const handle = event.target.closest('[data-velocity-handle]');
      if (arrow && handle && activeScenario) {
        const index = Number(arrow.getAttribute('data-body-index'));
        const scene = activeScenes.find(item => item.svg === event.currentTarget);
        const particle = scene && scene.particles[index];
        const point = scenePointFromPointer(event,event.currentTarget);
        if (!particle || !point) return;
        const tip = {
          x:Number(handle.getAttribute('data-tip-x')),
          y:Number(handle.getAttribute('data-tip-y'))
        };
        const center = {
          x:Number(particle.disc.getAttribute('cx')),
          y:Number(particle.disc.getAttribute('cy'))
        };
        pause();
        dragState = {
          mode:'velocity',
          bodyKey:particle.body.key,
          bodyIndex:index,
          pointerId:event.pointerId,
          svg:event.currentTarget,
          pointerStart:point,
          grabOffset:{x:point.x - tip.x,y:point.y - tip.y},
          center,
          pointerMoved:false,
          velocity:{...particle.renderedVelocity}
        };
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch (error) {
          // Synthetic events from the enlarged live view cannot own native pointer capture.
        }
        event.preventDefault();
        return;
      }
      const target = event.target.closest('[data-user-body-key]');
      if (!target || !activeScenario) return;
      const key = target.getAttribute('data-user-body-key');
      const body = addedBodies(activeScenario.key).find(item => item.key === key);
      const point = scenePointFromPointer(event,event.currentTarget);
      if (!body || !point) return;
      pause();
      const scene = activeScenes.find(item => item.svg === event.currentTarget);
      if (!scene) return;
      const pointerModel = scenePointToModel(point,displayedViewRadius,scene.cameraCenter);
      dragState = {
        key,
        pointerId:event.pointerId,
        body,
        svg:event.currentTarget,
        pointerStart:pointerModel,
        rawStart:{x:body.x,y:body.y}
      };
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch (error) {
        // Synthetic events from the enlarged live view cannot own native pointer capture.
      }
      event.preventDefault();
    }

    /** Changes a focused body's velocity vector with the arrow keys.
     * @param {KeyboardEvent} event Key event from a simulation SVG.
     * @returns {void}
     */
    function onSceneKeyDown(event){
      const arrow = event.target.closest('[data-velocity-arrow]');
      if (!arrow) return;
      const index = Number(arrow.getAttribute('data-body-index'));
      const scene = activeScenes.find(item => item.svg === event.currentTarget);
      const particle = scene && scene.particles[index];
      if (!particle) return;
      const velocity = {...particle.renderedVelocity};
      const increment = 0.05;
      if (event.key === 'ArrowRight') {
        velocity.vx += increment;
      } else if (event.key === 'ArrowLeft') {
        velocity.vx -= increment;
      } else if (event.key === 'ArrowUp') {
        velocity.vy += increment;
      } else if (event.key === 'ArrowDown') {
        velocity.vy -= increment;
      } else {
        return;
      }
      event.preventDefault();
      pause();
      saveInitialVelocity(particle.body.key,velocity);
      rebuildActiveScenario(0);
    }

    /** Previews a changed body location in each active view without reintegrating every pointer move.
     * @param {PointerEvent} event Pointer-move event.
     * @returns {void}
     */
    function onScenePointerMove(event){
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      const point = scenePointFromPointer(event,dragState.svg);
      if (!point) return;
      if (dragState.mode === 'velocity') {
        const pointerDistance = Math.hypot(point.x - dragState.pointerStart.x,point.y - dragState.pointerStart.y);
        if (pointerDistance < 1.5) {
          return;
        }
        dragState.pointerMoved = true;
        const endpoint = {
          x:point.x - dragState.grabOffset.x,
          y:point.y - dragState.grabOffset.y
        };
        const deltaX = endpoint.x - dragState.center.x;
        const deltaY = endpoint.y - dragState.center.y;
        const distance = Math.hypot(deltaX,deltaY);
        const particle = activeScenes[0].particles[dragState.bodyIndex];
        const speed = Math.max(0,(distance - particle.radius - 9) / 36);
        let directionX = 1;
        let directionY = 0;
        if (distance > 0) {
          directionX = deltaX / distance;
          directionY = deltaY / distance;
        }
        dragState.velocity = {
          vx:directionX * speed,
          vy:-directionY * speed
        };
        activeScenes.forEach(scene => {
          const particle = scene.particles[dragState.bodyIndex];
          const position = plotPoint(
            scene.run.states[frameIndex][dragState.bodyIndex * 2],
            scene.run.states[frameIndex][dragState.bodyIndex * 2 + 1],
            displayedViewRadius,
            scene.cameraCenter
          );
          renderVelocityArrow(particle,position,dragState.velocity);
        });
        event.preventDefault();
        return;
      }
      const scene = activeScenes.find(item => item.svg === event.currentTarget);
      if (!scene) return;
      const pointerModel = scenePointToModel(point,displayedViewRadius,scene.cameraCenter);
      dragState.body.x = dragState.rawStart.x + pointerModel.x - dragState.pointerStart.x;
      dragState.body.y = dragState.rawStart.y + pointerModel.y - dragState.pointerStart.y;
      const displayPoint = {x:point.x,y:point.y};
      activeScenes.forEach(scene => {
        const particle = scene.particles.find(item => item.body.key === dragState.key);
        if (particle) setParticlePoint(particle,displayPoint);
      });
      event.preventDefault();
    }

    /** Commits a dragged starting position and recomputes all current comparison runs.
     * @param {PointerEvent} event Pointer-up or pointer-cancel event.
     * @returns {void}
     */
    function onScenePointerUp(event){
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      onScenePointerMove(event);
      const frame = frameIndex;
      if (dragState.mode === 'velocity') {
        if (!dragState.pointerMoved) {
          dragState = null;
          renderFrame(frame);
          event.preventDefault();
          return;
        }
        const bodyKey = dragState.bodyKey;
        const velocity = {...dragState.velocity};
        saveInitialVelocity(bodyKey,velocity);
        dragState = null;
        rebuildActiveScenario(0);
        event.preventDefault();
        return;
      }
      dragState = null;
      rebuildActiveScenario(frame);
      event.preventDefault();
    }

    /** Saves a changed initial velocity in the active scenario or its added-body record.
     * @param {string} bodyKey Stable body identifier.
     * @param {{vx:number,vy:number}} velocity New initial velocity in model units.
     * @returns {void}
     */
    function saveInitialVelocity(bodyKey,velocity){
      const extra = addedBodies(activeScenario.key).find(body => body.key === bodyKey);
      if (extra) {
        extra.vx = velocity.vx;
        extra.vy = velocity.vy;
        return;
      }
      let bodies = editedBodiesByScenario.get(activeScenario.key);
      if (!bodies) {
        bodies = activeScenario.bodies.map(body => ({...body}));
        editedBodiesByScenario.set(activeScenario.key,bodies);
      }
      const body = bodies.find(item => item.key === bodyKey);
      if (body) {
        body.vx = velocity.vx;
        body.vy = velocity.vy;
      }
    }

    /** Subtracts the system velocity from every body after an explicit user request.
     * @returns {void} No value; corrected starting velocities are saved and the run restarts.
     */
    function zeroActiveScenarioMomentum(){
      if (!activeScenario) {
        return;
      }
      pause();
      const extras = addedBodies(activeScenario.key);
      const scenario = scenarioWithExtras(activeScenario,extras);
      const correctedBodies = options.model.zeroMomentum(scenario.bodies);
      const extraKeys = new Set(extras.map(body => body.key));
      const editedBodies = correctedBodies
        .filter(body => !extraKeys.has(body.key))
        .map(body => ({...body}));
      editedBodiesByScenario.set(activeScenario.key,editedBodies);
      extras.forEach(extra => {
        const correctedBody = correctedBodies.find(body => body.key === extra.key);
        if (correctedBody) {
          extra.vx = correctedBody.vx;
          extra.vy = correctedBody.vy;
        }
      });
      simulations.delete(activeScenario.key);
      rebuildActiveScenario(0);
    }

    /** Draws a velocity vector at its body and records the arrow tip for direct pointer editing.
     * @param {object} particle Render nodes for one simulated body.
     * @param {{x:number,y:number}} point Current plotted body position.
     * @param {{vx:number,vy:number}} velocity Instantaneous or edited velocity.
     * @returns {void}
     */
    function renderVelocityArrow(particle,point,velocity){
      particle.renderedVelocity = {vx:velocity.vx,vy:velocity.vy};
      const magnitude = Math.hypot(velocity.vx,velocity.vy);
      let dx = velocity.vx;
      let dy = -velocity.vy;
      if (magnitude < 0.0001) {
        dx = 1;
        dy = 0;
        particle.velocityShaft.setAttribute('stroke-dasharray','2 2');
        particle.velocityGroup.classList.add('is-zero');
      } else {
        const length = Math.hypot(dx,dy);
        particle.velocityShaft.removeAttribute('stroke-dasharray');
        particle.velocityGroup.classList.remove('is-zero');
      }
      let directionX = 1;
      let directionY = 0;
      if (magnitude > 0.0001) {
        directionX = dx / magnitude;
        directionY = dy / magnitude;
      }
      let visualLength = particle.radius + 9 + magnitude * 36;
      if (magnitude < 0.0001) {
        visualLength = particle.radius + 12;
      }
      if (visualLength > 72) {
        visualLength = 72;
      }
      const startX = point.x + directionX * particle.radius;
      const startY = point.y + directionY * particle.radius;
      const endX = point.x + directionX * visualLength;
      const endY = point.y + directionY * visualLength;
      particle.velocityShaft.setAttribute('d','M' + startX.toFixed(2) + ' ' + startY.toFixed(2) + ' L' + endX.toFixed(2) + ' ' + endY.toFixed(2));
      const perpendicularX = -directionY;
      const perpendicularY = directionX;
      const backX = endX - directionX * 11;
      const backY = endY - directionY * 11;
      const wingX = perpendicularX * 6;
      const wingY = perpendicularY * 6;
      particle.velocityHandle.setAttribute('d','M' + startX.toFixed(2) + ' ' + startY.toFixed(2)
        + ' L' + endX.toFixed(2) + ' ' + endY.toFixed(2));
      particle.velocityHandle.setAttribute('data-tip-x',endX.toFixed(2));
      particle.velocityHandle.setAttribute('data-tip-y',endY.toFixed(2));
      particle.velocityHead.setAttribute('d','M' + endX.toFixed(2) + ' ' + endY.toFixed(2)
        + ' L' + (backX + wingX).toFixed(2) + ' ' + (backY + wingY).toFixed(2)
        + ' L' + (backX - wingX).toFixed(2) + ' ' + (backY - wingY).toFixed(2) + ' Z');
      particle.velocityHandle.setAttribute('aria-valuetext',magnitude.toFixed(3));
      particle.velocityHandle.setAttribute('aria-valuenow',magnitude.toFixed(3));
      particle.velocityHandle.setAttribute('aria-label',options.copy.three_body_velocity_arrow.replace('{body}',particle.body.key));
    }

    /** Places one rendered particle's disc, highlight, and label at a plot point.
     * @param {object} particle Render nodes for one simulated body.
     * @param {{x:number,y:number}} point Local SVG coordinates.
     * @returns {void}
     */
    function setParticlePoint(particle,point){
      particle.disc.setAttribute('cx',String(point.x));
      particle.disc.setAttribute('cy',String(point.y));
      particle.highlight.setAttribute('cx',String(point.x - particle.radius * 0.3));
      particle.highlight.setAttribute('cy',String(point.y - particle.radius * 0.3));
      particle.letter.setAttribute('x',String(point.x));
      particle.letter.setAttribute('y',String(point.y));
    }

    /** Draws bounded recent path samples and moves each ball to the selected time.
     * @param {object} scene Render-ready scene from createScene.
     * @param {number} frame Trajectory index to display.
     * @param {number} viewRadius Current shared plot radius for visible runs.
     * @returns {void}
     */
    function renderScene(scene,frame,viewRadius,center){
      const originPoint = plotPoint(0,0,viewRadius,center);
      scene.horizontalAxis.setAttribute('y1',String(originPoint.y));
      scene.horizontalAxis.setAttribute('y2',String(originPoint.y));
      scene.verticalAxis.setAttribute('x1',String(originPoint.x));
      scene.verticalAxis.setAttribute('x2',String(originPoint.x));
      scene.originMarker.setAttribute('cx',String(originPoint.x));
      scene.originMarker.setAttribute('cy',String(originPoint.y));
      scene.particles.forEach(particle => {
        const positions = scene.run.states;
        const stride = Math.max(1,Math.ceil(frame / maximumTrailPoints));
        const commands = [];
        let lastFrame = -1;
        for (let index = 0; index <= frame; index += stride) {
          const pointIndex = particle.index * 2;
          const point = plotPoint(positions[index][pointIndex],positions[index][pointIndex + 1],viewRadius,center);
          if (index === 0) {
            commands.push('M' + point.x.toFixed(2) + ' ' + point.y.toFixed(2));
          } else {
            commands.push('L' + point.x.toFixed(2) + ' ' + point.y.toFixed(2));
          }
          lastFrame = index;
        }
        if (lastFrame !== frame) {
          const pointIndex = particle.index * 2;
          const lastPoint = plotPoint(positions[frame][pointIndex],positions[frame][pointIndex + 1],viewRadius,center);
          commands.push('L' + lastPoint.x.toFixed(2) + ' ' + lastPoint.y.toFixed(2));
        }
        particle.path.setAttribute('d',commands.join(' '));
        const currentIndex = particle.index * 2;
        const currentPoint = plotPoint(positions[frame][currentIndex],positions[frame][currentIndex + 1],viewRadius,center);
        particle.disc.setAttribute('cx',String(currentPoint.x));
        particle.disc.setAttribute('cy',String(currentPoint.y));
        particle.highlight.setAttribute('cx',String(currentPoint.x - particle.radius * 0.3));
        particle.highlight.setAttribute('cy',String(currentPoint.y - particle.radius * 0.3));
        particle.letter.setAttribute('x',String(currentPoint.x));
        particle.letter.setAttribute('y',String(currentPoint.y));
        let velocity = {vx:particle.body.vx,vy:particle.body.vy};
        if (frame > 0) {
          const previousPoint = positions[frame - 1];
          velocity = {
            vx:(positions[frame][currentIndex] - previousPoint[currentIndex]) / scene.run.step,
            vy:(positions[frame][currentIndex + 1] - previousPoint[currentIndex + 1]) / scene.run.step
          };
        }
        renderVelocityArrow(particle,currentPoint,velocity);
      });
    }

    /** Renders all active runs together so the comparison remains frame-synchronized.
     * @param {number} frame Selected trajectory index.
     * @returns {void}
     */
    function renderFrame(frame){
      const lastFrame = activeRuns[0].states.length - 1;
      frameIndex = Math.max(0,Math.min(lastFrame,Math.round(frame)));
      const escapeKey = sharedEscapedBodyKey(frameIndex);
      focusNote.hidden = !escapeKey;
      if (escapeKey) {
        focusNote.textContent = options.copy.three_body_focus_note.replace('{body}',escapeKey);
      }
      let nextViewRadius = 0;
      let requiredRadiusAtCurrentCenter = 0;
      activeScenes.forEach(scene => {
        const state = scene.run.states[frameIndex];
        const focusBodyIndices = scene.run.bodies
          .map((body,index) => ({body,index}))
          .filter(item => item.body.key !== escapeKey)
          .map(item => item.index);
        scene.focusBodyIndices = null;
        let cameraCenter = {x:0,y:0};
        let targetExtent = scene.maximumExtentByFrame[frameIndex];
        let minimumRadius = scene.radius;
        if (escapeKey && focusBodyIndices.length > 0) {
          cameraCenter = centerOfMassForBodies(scene,state,focusBodyIndices);
          targetExtent = options.model.measureFrameExtent(state,focusBodyIndices,cameraCenter);
          minimumRadius = Math.max(0.35,scene.radius * 0.22);
          scene.focusBodyIndices = focusBodyIndices;
          requiredRadiusAtCurrentCenter = Math.max(requiredRadiusAtCurrentCenter,
            options.model.measureFrameExtent(state,focusBodyIndices,scene.cameraCenter) * automaticViewMargin);
        }
        scene.targetCameraCenter = cameraCenter;
        nextViewRadius = Math.max(nextViewRadius,targetExtent * automaticViewMargin,minimumRadius);
      });
      targetViewRadius = nextViewRadius;
      if (requiredRadiusAtCurrentCenter > displayedViewRadius) {
        displayedViewRadius = requiredRadiusAtCurrentCenter;
      }
      if (targetViewRadius > displayedViewRadius) {
        displayedViewRadius = targetViewRadius;
      }
      if (playing) {
        advanceCamera(view.performance.now());
      } else if (cameraIsMoving()) {
        scheduleCameraReturn();
      } else {
        cameraPreviousFrameTime = 0;
      }
      activeScenes.forEach(scene => renderScene(scene,frameIndex,displayedViewRadius,scene.cameraCenter));
      updateTimeReadout(frameIndex);
    }

    /** Returns the same lasting escaped body across every active comparison run, when established.
     * @param {number} frame Selected output frame.
     * @returns {string|null} Stable body key to exclude from framing, or null when no shared escape is known.
     */
    function sharedEscapedBodyKey(frame){
      if (activeScenes.length === 0) {
        return null;
      }
      const firstEscape = activeScenes[0].escapeInfo;
      if (!firstEscape || frame < firstEscape.frameIndex) {
        return null;
      }
      for (let index = 1; index < activeScenes.length; index += 1) {
        const escape = activeScenes[index].escapeInfo;
        if (!escape || escape.bodyKey !== firstEscape.bodyKey || frame < escape.frameIndex) {
          return null;
        }
      }
      return firstEscape.bodyKey;
    }

    /** Calculates the mass-weighted camera center for the bodies that remain in focus.
     * @param {object} scene Render-ready scene from createScene.
     * @param {number[]} state Flat x/y position frame.
     * @param {number[]} bodyIndices Indices of the bodies included in the visible cluster.
     * @returns {{x:number,y:number}} Current center of mass for the focused bodies.
     */
    function centerOfMassForBodies(scene,state,bodyIndices){
      let totalMass = 0;
      let x = 0;
      let y = 0;
      bodyIndices.forEach(index => {
        const body = scene.run.bodies[index];
        totalMass += body.mass;
        x += body.mass * state[index * 2];
        y += body.mass * state[index * 2 + 1];
      });
      return {x:x / totalMass,y:y / totalMass};
    }

    /** Creates the active scene pair and updates the comparison captions for a scenario.
     * @param {object} scenario Active base scenario.
     * @returns {void}
     */
    function createActiveScenes(scenario){
      cancelCameraAnimation();
      displayedViewRadius = scenario.viewRadius;
      targetViewRadius = scenario.viewRadius;
      focusNote.hidden = true;
      const isComparison = activeRuns.length > 1;
      mainFigure.hidden = isComparison;
      comparison.hidden = !isComparison;
      card.querySelector('[data-three-body-main-caption]').textContent = options.copy.three_body_trajectory;
      card.querySelector('[data-three-body-original-caption]').textContent = options.copy.three_body_original;
      card.querySelector('[data-three-body-perturbed-caption]').textContent = options.copy.three_body_perturbed;
      activeScenes = [];
      if (isComparison) {
        activeScenes.push(createScene(originalHost,activeRuns[0],scenario.viewRadius,options.copy.three_body_original_aria));
        activeScenes.push(createScene(perturbedHost,activeRuns[1],scenario.viewRadius,options.copy.three_body_perturbed_aria));
      } else {
        activeScenes.push(createScene(mainHost,activeRuns[0],scenario.viewRadius,options.copy.three_body_trajectory_aria));
      }
      activeScenes.forEach(scene => {
        scene.cameraCenter = {x:0,y:0};
        scene.targetCameraCenter = {x:0,y:0};
      });
    }

    /** Updates localized mass and scenario descriptions from the current simulation runs.
     * @param {object} scenario Active base scenario.
     * @returns {void}
     */
    function updateScenarioReadouts(scenario){
      const masses = activeRuns[0].bodies.map(body => {
        return new Intl.NumberFormat(options.language,{maximumFractionDigits:3}).format(body.mass);
      });
      card.querySelector('[data-three-body-readout]').textContent = options.copy.three_body_mass
        .replace('{masses}',masses.join(' : '));
      let description = options.copy[scenario.descriptionKey];
      if (scenario.comparisonVelocityDelta) {
        const change = new Intl.NumberFormat(options.language,{maximumFractionDigits:3}).format(
          Math.hypot(scenario.comparisonVelocityDelta.x,scenario.comparisonVelocityDelta.y));
        description = description.replace('{delta}',change);
      }
      card.querySelector('[data-three-body-description]').textContent = description;
    }

    /** Reuses or computes scenario trajectories and creates the matching scene layout.
     * @param {object} scenario Selected configuration record.
     * @returns {void}
     */
    function selectScenario(scenario){
      pause();
      const key = scenario.key;
      activeScenario = scenario;
      const extras = addedBodies(key);
      activeUserBodyKeys = new Set(extras.map(body => body.key));
      if (extras.length === 0 && simulations.has(key)) {
        activeRuns = simulations.get(key);
      } else {
        const simulationScenario = scenarioWithExtras(scenario,extras);
        const primaryRun = options.model.simulate(simulationScenario,options.configuration);
        activeRuns = [primaryRun];
        if (scenario.comparisonVelocityDelta) {
          activeRuns.push(options.model.simulate(simulationScenario,options.configuration,scenario.comparisonVelocityDelta));
        }
        if (extras.length === 0) simulations.set(key,activeRuns);
      }
      frameIndex = 0;
      scenarioButtons.forEach(button => {
        const isSelected = button.getAttribute('data-scenario') === key;
        button.setAttribute('aria-pressed',String(isSelected));
      });
      updateScenarioReadouts(scenario);
      renderAddedBodies(scenario);
      createActiveScenes(scenario);
      range.max = String(activeRuns[0].states.length - 1);
      range.step = '1';
      range.value = '0';
      range.setAttribute('aria-label',options.copy.three_body_timeline);
      renderFrame(0);
      if (typeof options.updateLayout === 'function') {
        options.updateLayout(card);
      }
    }

    /** Advances the simulation at a stable model-time rate using animation frames.
     * @param {number} timestamp High-resolution animation-frame timestamp.
     * @returns {void}
     */
    function animate(timestamp){
      if (!playing) {
        return;
      }
      if (!previousFrameTime) {
        previousFrameTime = timestamp;
      }
      timeRemainder += (timestamp - previousFrameTime) / 1000 * playbackTimeUnitsPerSecond;
      previousFrameTime = timestamp;
      const frameAdvance = Math.floor(timeRemainder / activeRuns[0].step);
      if (frameAdvance > 0) {
        timeRemainder -= frameAdvance * activeRuns[0].step;
        renderFrame(frameIndex + frameAdvance);
      }
      if (frameIndex >= activeRuns[0].states.length - 1) {
        pause();
        return;
      }
      animationFrame = view.requestAnimationFrame(animate);
    }

    /** Starts playback at the current slider position, restarting at the end.
     * @returns {void}
     */
    function play(){
      if (frameIndex >= activeRuns[0].states.length - 1) {
        renderFrame(0);
      }
      if (playing) {
        pause();
        return;
      }
      playing = true;
      previousFrameTime = 0;
      updatePlaybackButton();
      animationFrame = view.requestAnimationFrame(animate);
    }

    /** Translates the fixed card labels and accessible names from the active locale.
     * @returns {void}
     */
    function updateCopy(){
      card.querySelector('[data-three-body-title]').textContent = options.copy.title_three_body;
      card.querySelector('[data-three-body-scenarios]').setAttribute('aria-label',options.copy.three_body_scenarios);
      card.querySelectorAll('[data-copy-key]').forEach(label => {
        label.textContent = options.copy[label.getAttribute('data-copy-key')];
        const button = label.closest('[data-scenario]');
        if (button) {
          button.setAttribute('aria-label',label.textContent);
        }
      });
      card.querySelector('[data-three-body-timeline-label]').textContent = options.copy.three_body_timeline;
      card.querySelector('[data-three-body-view-note]').textContent = options.copy.three_body_view_note;
      card.querySelector('[data-three-body-velocity-note]').textContent = options.copy.three_body_velocity_note;
      card.querySelector('[data-three-body-disturber-label]').textContent = options.copy.three_body_disturber_label;
      card.querySelectorAll('[data-disturber-copy]').forEach(option => {
        option.textContent = options.copy[option.getAttribute('data-disturber-copy')];
      });
      disturberAddButton.textContent = options.copy.three_body_disturber_add;
      disturberResetButton.textContent = options.copy.three_body_disturber_reset;
      zeroMomentumButton.textContent = options.copy.three_body_zero_momentum;
      zeroMomentumButton.setAttribute('aria-label',options.copy.three_body_zero_momentum);
      zeroMomentumButton.title = options.copy.three_body_zero_momentum_help;
      card.querySelector('[data-three-body-disturber-note]').textContent = options.copy.three_body_disturber_note;
      backButton.textContent = '‹';
      backButton.setAttribute('aria-label',options.copy.three_body_step_back);
      forwardButton.textContent = '›';
      forwardButton.setAttribute('aria-label',options.copy.three_body_step_forward);
      resetButton.textContent = '↺';
      resetButton.setAttribute('aria-label',options.copy.three_body_reset);
      updatePlaybackButton();
    }

    /** Stops playback when the document is hidden to avoid an invisible animation running on.
     * @returns {void}
     */
    function handleVisibilityChange(){
      if (document.visibilityState === 'hidden') {
        pause();
      }
    }

    updateCopy();
    scenarioButtons.forEach(button => {
      button.addEventListener('click',() => {
        const scenario = findScenario(button.getAttribute('data-scenario'));
        if (scenario) {
          selectScenario(scenario);
        }
      });
    });
    playButton.addEventListener('click',play);
    range.addEventListener('input',() => {
      pause();
      renderFrame(Number(range.value));
    });
    backButton.addEventListener('click',() => {
      pause();
      renderFrame(frameIndex - 1);
    });
    forwardButton.addEventListener('click',() => {
      pause();
      renderFrame(frameIndex + 1);
    });
    resetButton.addEventListener('click',() => {
      pause();
      editedBodiesByScenario.delete(activeScenario.key);
      rebuildActiveScenario(0);
    });
    disturberAddButton.addEventListener('click',addDisturber);
    disturberResetButton.addEventListener('click',resetDisturbers);
    zeroMomentumButton.addEventListener('click',zeroActiveScenarioMomentum);
    document.addEventListener('visibilitychange',handleVisibilityChange);
    slot.replaceWith(card);
    selectScenario(scenarios[0]);
    return card;
  }

  return {mount};
})();
