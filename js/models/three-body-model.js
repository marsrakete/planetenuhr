window.PLANETENUHR_THREE_BODY_MODEL = (() => {
  'use strict';

  const ADAPTIVE_STEP_FRACTION = 0.02;
  const MAX_INTEGRATION_STEPS = 1000000;
  const MIN_STEP_RATIO = 1e-8;
  const ESCAPE_DISTANCE_MULTIPLIER = 3;
  const ESCAPE_RATIO_THRESHOLD = 8;
  const ESCAPE_PERSISTENCE_FRACTION = 0.02;
  const MIN_ESCAPE_PERSISTENCE_FRAMES = 12;

  /** Validates and copies the masses, positions and velocities for one simulation.
   * @param {object[]} bodies Body records with key, mass, x, y, vx and vy fields.
   * @returns {object[]} Independent body records with the initial center of mass at the origin and velocities unchanged.
   */
  function prepareBodies(bodies){
    if (!Array.isArray(bodies) || bodies.length < 3 || bodies.length > 8) {
      throw new TypeError('A simulation requires three to eight bodies.');
    }
    const copied = bodies.map(body => {
      const values = [body.mass,body.x,body.y,body.vx,body.vy];
      if (typeof body.key !== 'string' || values.some(value => !Number.isFinite(value)) || body.mass <= 0) {
        throw new TypeError('Each body requires a key, a positive mass and finite coordinates.');
      }
      return {
        key:body.key,
        mass:body.mass,
        x:body.x,
        y:body.y,
        vx:body.vx,
        vy:body.vy,
        color:String(body.color || '#5376c8')
      };
    });
    return centerInitialPositionAtOrigin(copied);
  }

  /** Moves the initial position origin to the system center of mass without altering any velocity.
   * @param {object[]} bodies Valid body records.
   * @returns {object[]} New body records positioned around their initial center of mass.
   */
  function centerInitialPositionAtOrigin(bodies){
    if (!Array.isArray(bodies) || bodies.length === 0) {
      throw new TypeError('At least one body is required.');
    }
    let totalMass = 0;
    let centerX = 0;
    let centerY = 0;
    bodies.forEach(body => {
      if (!Number.isFinite(body.mass) || body.mass <= 0) {
        throw new TypeError('Body masses must be positive finite numbers.');
      }
      totalMass += body.mass;
      centerX += body.mass * body.x;
      centerY += body.mass * body.y;
    });
    return bodies.map(body => ({
      ...body,
      x:body.x - centerX / totalMass,
      y:body.y - centerY / totalMass
    }));
  }

  /** Explicitly subtracts the mass-weighted system velocity from every body.
   * @param {object[]} bodies Body records with positive masses and finite velocities.
   * @returns {object[]} Independent body records with zero total momentum and positions unchanged.
   */
  function zeroMomentum(bodies){
    if (!Array.isArray(bodies) || bodies.length === 0) {
      throw new TypeError('At least one body is required to zero momentum.');
    }
    let totalMass = 0;
    let momentumX = 0;
    let momentumY = 0;
    bodies.forEach(body => {
      if (!Number.isFinite(body.mass) || body.mass <= 0
        || !Number.isFinite(body.vx) || !Number.isFinite(body.vy)) {
        throw new TypeError('Bodies require positive masses and finite velocities.');
      }
      totalMass += body.mass;
      momentumX += body.mass * body.vx;
      momentumY += body.mass * body.vy;
    });
    const centerVelocityX = momentumX / totalMass;
    const centerVelocityY = momentumY / totalMass;
    return bodies.map(body => ({
      ...body,
      vx:body.vx - centerVelocityX,
      vy:body.vy - centerVelocityY
    }));
  }

  /** Measures the greatest x or y distance from a center for selected bodies in one frame.
   * @param {number[]} state Flat sequence of finite x/y body coordinates.
   * @param {number[]|null} bodyIndices Optional body indices; null selects every body.
   * @param {{x:number,y:number}} center Coordinate origin for the measurement.
   * @returns {number} Greatest absolute relative coordinate, or zero when selected bodies match the center.
   */
  function measureFrameExtent(state,bodyIndices,center){
    if (!Array.isArray(state) || state.length < 2 || state.length % 2 !== 0
      || state.some(value => !Number.isFinite(value))) {
      throw new TypeError('A frame requires finite x/y coordinate pairs.');
    }
    let selectedIndices = bodyIndices;
    if (selectedIndices === undefined || selectedIndices === null) {
      selectedIndices = Array.from({length:state.length / 2},(value,index) => index);
    }
    if (!Array.isArray(selectedIndices) || selectedIndices.length === 0
      || selectedIndices.some(index => !Number.isInteger(index) || index < 0 || index >= state.length / 2)) {
      throw new TypeError('Frame extent requires valid body indices.');
    }
    let origin = center;
    if (origin === undefined || origin === null) {
      origin = {x:0,y:0};
    }
    if (!Number.isFinite(origin.x) || !Number.isFinite(origin.y)) {
      throw new TypeError('Frame extent requires a finite center.');
    }
    let extent = 0;
    selectedIndices.forEach(index => {
      extent = Math.max(extent,Math.abs(state[index * 2] - origin.x),Math.abs(state[index * 2 + 1] - origin.y));
    });
    return extent;
  }

  /** Finds a body that remains far from the compact group through the rest of a precomputed run.
   * @param {{bodies:object[],states:number[][]}} run Completed trajectory with body masses and position frames.
   * @param {number} scenarioRadius Reference radius used to reject ordinary close-encounter swings.
   * @returns {{bodyIndex:number,frameIndex:number,bodyKey:string}|null} Lasting escape transition, or null when none is established.
   */
  function findPermanentEscape(run,scenarioRadius){
    if (!run || !Array.isArray(run.bodies) || run.bodies.length < 3 || !Array.isArray(run.states)
      || run.states.length < MIN_ESCAPE_PERSISTENCE_FRAMES || !Number.isFinite(scenarioRadius) || scenarioRadius <= 0) {
      throw new TypeError('Escape detection requires a completed run and a positive scenario radius.');
    }
    const bodyCount = run.bodies.length;
    run.states.forEach(state => {
      if (!Array.isArray(state) || state.length !== bodyCount * 2 || state.some(value => !Number.isFinite(value))) {
        throw new TypeError('Escape detection requires finite position frames for every body.');
      }
    });
    run.bodies.forEach(body => {
      if (!Number.isFinite(body.mass) || body.mass <= 0 || typeof body.key !== 'string') {
        throw new TypeError('Escape detection requires keyed bodies with positive finite masses.');
      }
    });
    const minimumPersistence = Math.max(MIN_ESCAPE_PERSISTENCE_FRAMES,
      Math.ceil(run.states.length * ESCAPE_PERSISTENCE_FRACTION));
    let bestEscape = null;
    let bestFinalRatio = 0;
    let bestFinalDistance = 0;
    for (let candidateIndex = 0; candidateIndex < bodyCount; candidateIndex += 1) {
      let lastNearFrame = -1;
      let finalRatio = 0;
      let finalDistance = 0;
      run.states.forEach((state,frameIndex) => {
        let remainingMass = 0;
        let centerX = 0;
        let centerY = 0;
        for (let bodyIndex = 0; bodyIndex < bodyCount; bodyIndex += 1) {
          if (bodyIndex === candidateIndex) {
            continue;
          }
          const body = run.bodies[bodyIndex];
          remainingMass += body.mass;
          centerX += body.mass * state[bodyIndex * 2];
          centerY += body.mass * state[bodyIndex * 2 + 1];
        }
        centerX /= remainingMass;
        centerY /= remainingMass;
        let coreRadius = 0;
        for (let bodyIndex = 0; bodyIndex < bodyCount; bodyIndex += 1) {
          if (bodyIndex === candidateIndex) {
            continue;
          }
          coreRadius = Math.max(coreRadius,Math.hypot(
            state[bodyIndex * 2] - centerX,
            state[bodyIndex * 2 + 1] - centerY
          ));
        }
        const distance = Math.hypot(
          state[candidateIndex * 2] - centerX,
          state[candidateIndex * 2 + 1] - centerY
        );
        const ratio = distance / Math.max(coreRadius,scenarioRadius * 0.04,0.02);
        if (distance < scenarioRadius * ESCAPE_DISTANCE_MULTIPLIER || ratio < ESCAPE_RATIO_THRESHOLD) {
          lastNearFrame = frameIndex;
        }
        if (frameIndex === run.states.length - 1) {
          finalRatio = ratio;
          finalDistance = distance;
        }
      });
      const escapeFrame = lastNearFrame + 1;
      const persistenceFrames = run.states.length - escapeFrame;
      if (escapeFrame === 0 || persistenceFrames < minimumPersistence) {
        continue;
      }
      if (finalRatio > bestFinalRatio || (finalRatio === bestFinalRatio && finalDistance > bestFinalDistance)) {
        bestEscape = {bodyIndex:candidateIndex,frameIndex:escapeFrame,bodyKey:run.bodies[candidateIndex].key};
        bestFinalRatio = finalRatio;
        bestFinalDistance = finalDistance;
      }
    }
    return bestEscape;
  }

  /** Applies a small velocity change to a named body without altering the source scenario.
   * @param {object[]} bodies Prepared scenario body records.
   * @param {{bodyKey:string,x:number,y:number}} perturbation Velocity change in model units.
   * @returns {object[]} Updated body records, or copies unchanged when the key is not found.
   */
  function applyVelocityChange(bodies, perturbation){
    const changed = bodies.map(body => ({...body}));
    if (!perturbation || typeof perturbation.bodyKey !== 'string') {
      return changed;
    }
    const body = changed.find(item => item.key === perturbation.bodyKey);
    if (!body) {
      return changed;
    }
    body.vx += perturbation.x;
    body.vy += perturbation.y;
    return changed;
  }

  /** Calculates the Newtonian acceleration on every body with a small collision softening.
   * @param {number[][]} positions Flat x/y coordinate pairs.
   * @param {number[]} masses Positive body masses.
   * @param {number} gravitationalConstant Dimensionless gravitational constant.
   * @param {number} softening Distance used to keep point-mass collisions finite numerically.
   * @returns {number[][]} Acceleration vectors in body order.
   */
  function accelerations(positions, masses, gravitationalConstant, softening){
    const result = masses.map(() => [0,0]);
    const softeningSquared = softening * softening;
    for (let first = 0; first < masses.length; first += 1) {
      for (let second = first + 1; second < masses.length; second += 1) {
        const dx = positions[second][0] - positions[first][0];
        const dy = positions[second][1] - positions[first][1];
        const distanceSquared = dx * dx + dy * dy + softeningSquared;
        const inverseDistanceCubed = 1 / Math.pow(distanceSquared,1.5);
        const commonFactor = gravitationalConstant * inverseDistanceCubed;
        result[first][0] += commonFactor * masses[second] * dx;
        result[first][1] += commonFactor * masses[second] * dy;
        result[second][0] -= commonFactor * masses[first] * dx;
        result[second][1] -= commonFactor * masses[first] * dy;
      }
    }
    return result;
  }

  /** Chooses a safe integration step from the shortest pairwise free-fall or fly-by time.
   * @param {number[][]} positions Current position vectors.
   * @param {number[][]} velocities Current velocity vectors.
   * @param {number[][]} currentAccelerations Current acceleration vectors.
   * @param {number[]} masses Positive body masses in matching order.
   * @param {number} maximumStep Largest permitted integration step.
   * @param {number} softening Collision-softening distance used to keep the timescale finite.
   * @returns {number} Adaptive integration step no larger than maximumStep.
   */
  function chooseAdaptiveStep(positions, velocities, currentAccelerations, masses, maximumStep, softening){
    let shortestTimescale = Infinity;
    for (let first = 0; first < masses.length; first += 1) {
      for (let second = first + 1; second < masses.length; second += 1) {
        const dx = positions[second][0] - positions[first][0];
        const dy = positions[second][1] - positions[first][1];
        const distance = Math.sqrt(dx * dx + dy * dy + softening * softening);
        const relativeVelocityX = velocities[second][0] - velocities[first][0];
        const relativeVelocityY = velocities[second][1] - velocities[first][1];
        const relativeSpeed = Math.hypot(relativeVelocityX,relativeVelocityY);
        const relativeAccelerationX = currentAccelerations[second][0] - currentAccelerations[first][0];
        const relativeAccelerationY = currentAccelerations[second][1] - currentAccelerations[first][1];
        const relativeAcceleration = Math.hypot(relativeAccelerationX,relativeAccelerationY);
        if (relativeAcceleration > 0) {
          const freeFallTimescale = Math.sqrt(distance / relativeAcceleration);
          shortestTimescale = Math.min(shortestTimescale,freeFallTimescale);
        }
        if (relativeSpeed > 0) {
          const flyByTimescale = distance / relativeSpeed;
          shortestTimescale = Math.min(shortestTimescale,flyByTimescale);
        }
      }
    }
    let adaptiveStep = maximumStep;
    if (Number.isFinite(shortestTimescale)) {
      adaptiveStep = Math.min(maximumStep,ADAPTIVE_STEP_FRACTION * shortestTimescale);
    }
    const minimumStep = maximumStep * MIN_STEP_RATIO;
    if (adaptiveStep < minimumStep) {
      adaptiveStep = minimumStep;
    }
    return adaptiveStep;
  }

  /** Integrates a scenario with three to eight bodies using velocity Verlet and stores positions.
   * @param {object} scenario Scenario containing bodies, duration, output sampling interval and optional softening override.
   * @param {object} configuration Gravity and default collision-softening settings.
   * @param {object|null} [perturbation] Optional tiny initial velocity change for a comparison run.
   * @returns {{bodies:object[],states:number[][],step:number,duration:number,integrationSteps:number}} Precomputed trajectory sampled at the scenario interval.
   */
  function simulate(scenario, configuration, perturbation){
    if (!scenario || !Number.isFinite(scenario.step) || scenario.step <= 0
      || !Number.isFinite(scenario.time) || scenario.time <= 0
      || !configuration || !Number.isFinite(configuration.gravitationalConstant)
      || !Number.isFinite(configuration.softening) || configuration.softening < 0
      || (scenario.softening !== undefined
        && (!Number.isFinite(scenario.softening) || scenario.softening < 0))) {
      throw new TypeError('Scenario and gravity configuration are invalid.');
    }
    let softening = configuration.softening;
    if (scenario.softening !== undefined) {
      softening = scenario.softening;
    }
    let bodies = prepareBodies(scenario.bodies);
    bodies = applyVelocityChange(bodies,perturbation);
    const outputFrameCount = Math.ceil(scenario.time / scenario.step);
    if (outputFrameCount > 100000) {
      throw new RangeError('The requested simulation is too long.');
    }
    const masses = bodies.map(body => body.mass);
    let positions = bodies.map(body => [body.x,body.y]);
    let velocities = bodies.map(body => [body.vx,body.vy]);
    let currentAcceleration = accelerations(positions,masses,
      configuration.gravitationalConstant,softening);
    const states = [flattenPositions(positions)];
    let currentTime = 0;
    let integrationSteps = 0;
    for (let frameIndex = 0; frameIndex < outputFrameCount; frameIndex += 1) {
      const targetTime = Math.min((frameIndex + 1) * scenario.step,scenario.time);
      while (currentTime < targetTime) {
        const remainingTime = targetTime - currentTime;
        const adaptiveStep = chooseAdaptiveStep(positions,velocities,currentAcceleration,masses,
          Math.min(scenario.step,remainingTime),softening);
        const nextPositions = positions.map((point,index) => [
          point[0] + velocities[index][0] * adaptiveStep
            + 0.5 * currentAcceleration[index][0] * adaptiveStep * adaptiveStep,
          point[1] + velocities[index][1] * adaptiveStep
            + 0.5 * currentAcceleration[index][1] * adaptiveStep * adaptiveStep
        ]);
        const nextAcceleration = accelerations(nextPositions,masses,
          configuration.gravitationalConstant,softening);
        velocities = velocities.map((velocity,index) => [
          velocity[0] + 0.5 * (currentAcceleration[index][0] + nextAcceleration[index][0]) * adaptiveStep,
          velocity[1] + 0.5 * (currentAcceleration[index][1] + nextAcceleration[index][1]) * adaptiveStep
        ]);
        positions = nextPositions;
        currentAcceleration = nextAcceleration;
        currentTime += adaptiveStep;
        integrationSteps += 1;
        if (integrationSteps > MAX_INTEGRATION_STEPS) {
          throw new RangeError('Adaptive integration exceeded its safety limit.');
        }
      }
      currentTime = targetTime;
      states.push(flattenPositions(positions));
    }
    return {bodies,states,step:scenario.step,duration:scenario.time,integrationSteps};
  }

  /** Copies two-dimensional positions into the compact format retained for drawing.
   * @param {number[][]} positions Position vectors from one integrator step.
   * @returns {number[]} Flat coordinates in x/y order.
   */
  function flattenPositions(positions){
    const flattened = [];
    positions.forEach(point => flattened.push(point[0],point[1]));
    return flattened;
  }

  return {simulate,zeroMomentum,measureFrameExtent,findPermanentEscape};
})();
