const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

/** Loads the classic-script model and scenario data into an isolated browser-like context.
 * @returns {{model:object,configuration:object}} The public model API and simulation configuration.
 */
function loadThreeBodyResources(){
  const projectRoot = path.resolve(__dirname,'..');
  const context = {window:{}};
  vm.createContext(context);
  const modelSource = fs.readFileSync(path.join(projectRoot,'js/models/three-body-model.js'),'utf8');
  const configSource = fs.readFileSync(path.join(projectRoot,'js/data/three-body-config.js'),'utf8');
  vm.runInContext(modelSource,context);
  vm.runInContext(configSource,context);
  return {
    model:context.window.PLANETENUHR_THREE_BODY_MODEL,
    configuration:context.window.PLANETENUHR_THREE_BODY_CONFIG
  };
}

/** Verifies stable output timing and finite coordinates for every configured scenario.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('all configured scenarios produce finite, regularly sampled adaptive trajectories', function configuredScenariosUseAdaptiveIntegration(){
  const resources = loadThreeBodyResources();
  resources.configuration.scenarios.forEach(scenario => {
    const run = resources.model.simulate(scenario,resources.configuration);
    const expectedFrameCount = Math.ceil(scenario.time / scenario.step) + 1;
    assert.equal(run.states.length,expectedFrameCount,scenario.key + ' output frame count');
    assert.equal(run.duration,scenario.time,scenario.key + ' duration');
    assert.ok(run.integrationSteps >= expectedFrameCount - 1,scenario.key + ' internal step count');
    run.states.forEach(state => {
      state.forEach(value => assert.ok(Number.isFinite(value),scenario.key + ' finite position'));
    });
  });
});

/** Confirms that close encounters add internal steps without a false early ejection.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('Pythagorean close encounters trigger internal substeps and avoid premature escape', function pythagoreanCloseEncounterStaysResolved(){
  const resources = loadThreeBodyResources();
  const scenario = resources.configuration.scenarios.find(item => item.key === 'pythagorean');
  const shortRun = resources.model.simulate({...scenario,time:25},resources.configuration);
  const finalState = shortRun.states.at(-1);
  let maximumRadiusAtEnd = 0;
  for (let index = 0; index < finalState.length; index += 2) {
    maximumRadiusAtEnd = Math.max(maximumRadiusAtEnd,Math.hypot(finalState[index],finalState[index + 1]));
  }
  assert.ok(shortRun.integrationSteps > shortRun.states.length - 1);
  assert.ok(maximumRadiusAtEnd < 5,'the bodies should not be numerically ejected before the close-encounter phase');
});

/** Verifies that changing one initial velocity leaves the other body's vectors intact.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('changing one velocity preserves every other initial velocity', function preservesUneditedVelocities(){
  const resources = loadThreeBodyResources();
  const scenario = resources.configuration.scenarios.find(item => item.key === 'figure-eight');
  const bodies = scenario.bodies.map(body => ({...body}));
  bodies[0].vx += 0.2;
  bodies[0].vy -= 0.1;
  const run = resources.model.simulate({...scenario,bodies},resources.configuration);
  assert.equal(run.bodies[0].vx,bodies[0].vx);
  assert.equal(run.bodies[0].vy,bodies[0].vy);
  for (let index = 1; index < bodies.length; index += 1) {
    assert.equal(run.bodies[index].vx,bodies[index].vx);
    assert.equal(run.bodies[index].vy,bodies[index].vy);
  }
});

/** Verifies that the explicit momentum action adjusts all velocities and preserves positions.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('zeroMomentum changes all velocities only when explicitly called', function zeroesMassWeightedMomentum(){
  const resources = loadThreeBodyResources();
  const bodies = [
    {key:'A',mass:2,x:3,y:4,vx:3,vy:2},
    {key:'B',mass:1,x:-2,y:5,vx:0,vy:-1}
  ];
  const corrected = resources.model.zeroMomentum(bodies);
  assert.equal(corrected[0].x,bodies[0].x);
  assert.equal(corrected[0].y,bodies[0].y);
  assert.equal(corrected[0].vx,1);
  assert.equal(corrected[0].vy,1);
  assert.equal(corrected[1].vx,-2);
  assert.equal(corrected[1].vy,-2);
  assert.equal(2 * corrected[0].vx + corrected[1].vx,0);
  assert.equal(2 * corrected[0].vy + corrected[1].vy,0);
  assert.equal(bodies[0].vx,3);
  assert.throws(() => resources.model.zeroMomentum([]),/At least one body is required/);
});

/** Verifies frame extents are measured from the current positions rather than accumulated history.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('frame extent can shrink again when bodies return toward the origin', function measuresCurrentFrameExtent(){
  const resources = loadThreeBodyResources();
  assert.equal(resources.model.measureFrameExtent([4,-2,1,3]),4);
  assert.equal(resources.model.measureFrameExtent([0,0,0,0]),0);
  assert.equal(resources.model.measureFrameExtent([14,12,16,14],[0,1],{x:15,y:13}),1);
  assert.throws(() => resources.model.measureFrameExtent([1]),/finite x\/y coordinate pairs/);
  assert.throws(() => resources.model.measureFrameExtent([1,2],[2]),/valid body indices/);
});

/** Confirms a sustained ejection is detected while a temporary flyby is ignored.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('permanent escape detection focuses only after a lasting separation', function detectsLastingEscape(){
  const resources = loadThreeBodyResources();
  const bodies = [
    {key:'A',mass:1},
    {key:'B',mass:1},
    {key:'C',mass:1}
  ];
  /** Builds a synthetic path with a lasting separation after the selected frame.
   * @param {number} escapeFromFrame First frame where the third body is moved away.
   * @returns {{bodies:object[],states:number[][]}} Flat synthetic trajectory frames.
   */
  const makeFrames = function createSyntheticFrames(escapeFromFrame){
    const states = [];
    for (let frame = 0; frame < 60; frame += 1) {
      let thirdBodyX = 0.1;
      if (frame >= escapeFromFrame) {
        thirdBodyX = 20;
      }
      states.push([-0.1,0,0.1,0,thirdBodyX,0]);
    }
    return {bodies,states};
  };
  const lasting = resources.model.findPermanentEscape(makeFrames(20),1);
  assert.deepEqual(JSON.parse(JSON.stringify(lasting)),{bodyIndex:2,frameIndex:20,bodyKey:'C'});
  const briefFlyby = makeFrames(20);
  for (let frame = 20; frame < 25; frame += 1) {
    briefFlyby.states[frame][4] = 20;
  }
  for (let frame = 25; frame < briefFlyby.states.length; frame += 1) {
    briefFlyby.states[frame][4] = 0.1;
  }
  assert.equal(resources.model.findPermanentEscape(briefFlyby,1),null);
});

/** Confirms the configured Pythagorean run has an established escape while periodic motion does not.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('configured runs distinguish the Pythagorean escape from a returning orbit', function checksConfiguredEscapeOutcomes(){
  const resources = loadThreeBodyResources();
  const pythagorean = resources.configuration.scenarios.find(item => item.key === 'pythagorean');
  const figureEight = resources.configuration.scenarios.find(item => item.key === 'figure-eight');
  const escapeRun = resources.model.simulate(pythagorean,resources.configuration);
  const periodicRun = resources.model.simulate(figureEight,resources.configuration);
  const escape = resources.model.findPermanentEscape(escapeRun,pythagorean.viewRadius);
  assert.equal(escape.bodyKey,'3');
  assert.ok(escape.frameIndex > 0);
  assert.equal(resources.model.findPermanentEscape(periodicRun,figureEight.viewRadius),null);
});

/** Verifies invalid simulation settings fail with a readable error.
 * @returns {void} No value; test failures are reported through assertions.
 */
test('invalid simulation settings are rejected', function rejectsInvalidScenario(){
  const resources = loadThreeBodyResources();
  const scenario = resources.configuration.scenarios[0];
  assert.throws(simulateInvalidScenario,/Scenario and gravity configuration are invalid/);
  /** Runs the model with an invalid sampling interval to exercise validation.
   * @returns {object} The model output if validation unexpectedly accepts the input.
   */
  function simulateInvalidScenario(){
    return resources.model.simulate({...scenario,step:0},resources.configuration);
  }
});
