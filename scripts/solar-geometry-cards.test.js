process.env.TZ = 'Europe/Berlin';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const realm = vm.createContext({window:{},Date,Math,Intl});
for (const file of ['js/models/astronomy-coordinates.js','js/data/planet-elements-config.js','js/models/planet-model.js','js/models/solar-visibility-model.js','js/models/lagrange-model.js','js/cards/lagrange.js','js/models/analemma-model.js','js/cards/analemma.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),realm);
}
const solar = realm.window.PLANETENUHR_SOLAR_VISIBILITY;
/** Supplies the existing generic polar-coordinate convention to the scene model.
 * @param {number} center Shared x/y center. @param {number} radius Radius in plot units.
 * @param {number} fraction Full-circle fraction. @returns {object} Cartesian point.
 */
function polarPoint(center,radius,fraction){
  const angle = fraction*Math.PI*2-Math.PI/2;
  return {x:center+Math.cos(angle)*radius,y:center+Math.sin(angle)*radius};
}
const lagrange = realm.window.PLANETENUHR_LAGRANGE_MODEL.create({sunLongitude:solar.sunLongitude,polarPoint});
const analemma = realm.window.PLANETENUHR_ANALEMMA_MODEL.create({solarVisibility:solar,daysInYear:solar.daysInYear,dayOfYearLocal:solar.dayOfYearLocal});
const reference = JSON.parse(fs.readFileSync(path.join(__dirname,'baselines/solar-geometry-models.json'),'utf8'));

test('analemma help places true and mean noon on the same clock and separates the meridian angles', () => {
  const date = new Date(2026,11,3,12);
  const location = {latitude:52.52,longitude:13.405};
  const scene = analemma.explain(date,location);
  assert.equal(scene.clock,720);
  assert.equal(scene.longitude,4 * (location.longitude - 15));
  assert.ok(Math.abs(scene.mean - scene.solar - scene.equation) < 1e-10);
  assert.ok(Math.abs(scene.clock - scene.solar - scene.offset) < 1e-10);
  assert.ok(Math.abs(scene.sunAngle - scene.equatorAngle - scene.declination) < 1e-10);
  assert.ok(scene.solar < scene.clock && scene.clock < scene.mean);
  assert.equal(scene.altitudeDegrees,analemma.sampleYear(date,location).selectedSample.altitudeDegrees);
  const polar = analemma.explain(date,{latitude:89,longitude:15});
  assert.ok(polar.sunAngle < 0 && polar.meridianAltitude < 0);
  const south = analemma.explain(date,{latitude:-34,longitude:151});
  assert.ok(south.sunAngle > 90 && south.meridianAltitude > 0);
});

test('analemma shadow follows the noon altitude and handles the horizon and zenith', () => {
  const date = new Date(2026, 11, 3, 12);
  const location = {latitude:52.52,longitude:13.405};
  for (const [altitude, expected] of [[45, 1], [90, 0], [0, null], [-5, null]]) {
    const model = realm.window.PLANETENUHR_ANALEMMA_MODEL.create({
      solarVisibility:{...solar,approximateNoonAltitudeDegrees:() => altitude}
    });
    const scene = model.explain(date,location);
    if (expected === 1) {
      assert.ok(Math.abs(scene.shadowLength - expected) < 1e-10);
    } else {
      assert.equal(scene.shadowLength,expected);
    }
  }
});

test('five Lagrange scenes mirror the original geometry for the northern view and preserve the date input', () => {
  for (const item of reference.scenes) {
    const date = new Date(item.iso);
    const scene = lagrange.calculateScene(date);
    for (const key of ['earthPoint','l1Point','l2Point','l3Point','l4Point','l5Point']) {
      assert.ok(Math.abs(scene[key].x + item.result[key].x - 2 * scene.center) < 1e-10,key);
      assert.ok(Math.abs(scene[key].y - item.result[key].y) < 1e-10,key);
    }
    assert.equal(date.getTime(),Date.parse(item.iso));
  }
});

test('the 60° arc and orbital arrow place L4 ahead of Earth in the northern view', () => {
  const date = new Date('2026-10-27T12:00:00Z');
  const scene = lagrange.calculateScene(date);
  const next = lagrange.calculateScene(new Date('2026-10-28T12:00:00Z'));
  /** Measures the signed angle on the SVG plane about the Sun.
   * @param {object} start Starting point.
   * @param {object} end Ending point.
   * @returns {number} Angle in degrees, negative counterclockwise.
   */
  function angleBetween(start,end){
    const x1 = start.x - scene.center;
    const y1 = start.y - scene.center;
    const x2 = end.x - scene.center;
    const y2 = end.y - scene.center;
    return Math.atan2(x1 * y2 - y1 * x2,x1 * x2 + y1 * y2) * 180 / Math.PI;
  }
  assert.ok(angleBetween(scene.earthPoint,next.earthPoint) < 0);
  assert.ok(Math.abs(angleBetween(scene.earthPoint,scene.l4Point) + 60) < 1e-10);
  assert.ok(Math.abs(angleBetween(scene.earthPoint,scene.l5Point) - 60) < 1e-10);
  assert.ok(Math.abs(angleBetween(scene.earthPoint,scene.angleArc.start)) < 1e-10);
  assert.ok(Math.abs(angleBetween(scene.l4Point,scene.angleArc.end)) < 1e-10);
  assert.ok(angleBetween(scene.orbitArrow.start,scene.orbitArrow.end) < 0);
  assert.ok(Math.abs(angleBetween(scene.l4Point,scene.trojanGroup)) < 1e-10);
});

test('Lagrange schematic retains equilateral L4/L5 triangles and radial L1/L2/L3 positions', () => {
  const scene = lagrange.calculateScene(new Date('2026-10-27T12:00:00Z'));
  for (const point of [scene.l4Point,scene.l5Point]) {
    assert.ok(Math.abs(Math.hypot(point.x-scene.center,point.y-scene.center)-scene.orbitRadius)<1e-10);
    assert.ok(Math.abs(Math.hypot(point.x-scene.earthPoint.x,point.y-scene.earthPoint.y)-scene.orbitRadius)<1e-10);
  }
  assert.ok(Math.abs(Math.hypot(scene.l1Point.x-scene.center,scene.l1Point.y-scene.center)-110)<1e-10);
  assert.ok(Math.abs(Math.hypot(scene.l2Point.x-scene.center,scene.l2Point.y-scene.center)-146)<1e-10);
  assert.ok(Math.abs(scene.earthPoint.x+scene.l3Point.x-2*scene.center)<1e-10);
  assert.ok(Math.abs(scene.earthPoint.y+scene.l3Point.y-2*scene.center)<1e-10);
});

test('nine analemma annual sets preserve all samples, bounds and selected days across places, DST and leap year', () => {
  assert.equal(reference.timeZone,process.env.TZ);
  for (const item of reference.years) {
    const date = new Date(item.iso);
    const before = JSON.stringify(item.location);
    assert.deepEqual(JSON.parse(JSON.stringify(analemma.sampleYear(date,item.location))),item.result,item.location.key+' '+item.iso);
    assert.equal(date.getTime(),Date.parse(item.iso));
    assert.equal(JSON.stringify(item.location),before);
  }
});

test('annual aggregation calls the existing providers once per calendar day using explicit place and year', () => {
  let offsetCalls = 0;
  let altitudeCalls = 0;
  const location = {latitude:-30,longitude:151};
  const model = realm.window.PLANETENUHR_ANALEMMA_MODEL.create({daysInYear:solar.daysInYear,dayOfYearLocal:solar.dayOfYearLocal,
    solarVisibility:{
      approximateSolarNoonOffsetMinutes:(date,place) => {assert.equal(place,location);offsetCalls++;return date.getMonth()-6;},
      approximateNoonAltitudeDegrees:(date,place) => {assert.equal(place,location);altitudeCalls++;return place.latitude;}
    }
  });
  const result = model.sampleYear(new Date(2028,1,29,12),location);
  assert.equal(result.samples.length,366);
  assert.equal(offsetCalls,366);
  assert.equal(altitudeCalls,366);
  assert.equal(result.selectedSample.date.getMonth(),1);
  assert.equal(result.selectedSample.date.getDate(),29);
  assert.equal(result.maxOffset,6);
  assert.equal(result.minAltitude,-30);
  assert.equal(result.maxAltitude,-30);
});

test('controllers tolerate missing targets and retain the existing signed-minute formatting', () => {
  const options = {document:{getElementById:() => null},getTranslations:() => ({})};
  const context = {date:new Date(2026,11,1),language:'de',location:{latitude:52,longitude:13}};
  const controller = realm.window.PLANETENUHR_ANALEMMA_CARD.create(options);
  assert.equal(controller.formatSignedMinutes(2.25),'+2.3 min');
  assert.equal(controller.formatSignedMinutes(-2.25),'−2.3 min');
  assert.doesNotThrow(() => controller.render(context));
  assert.doesNotThrow(() => realm.window.PLANETENUHR_LAGRANGE_CARD.create(options).render(context));
});
