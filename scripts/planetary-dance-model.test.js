const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');

const realm = vm.createContext({window:{},Date,Math,Number});
for (const file of ['js/models/planetary-dance-model.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),realm);
}
const model = realm.window.PLANETENUHR_PLANETARY_DANCE_MODEL;

test('samples a relative orbit every two days and includes the exact boundary', () => {
  const start = new Date('2026-01-01T00:00:00Z');
  const position = (key,date) => ({x:key === 'earth' ? 1 : 2,y:(date.getTime() - start.getTime()) / 86400000,z:0});
  const samples = model.samplePair('earth','mars',start,5,2,position);
  assert.equal(samples.length,4);
  assert.deepEqual(Array.from(samples, sample => sample.elapsedDays),[0,2,4,5]);
  assert.equal(samples[2].relative.x,1);
  assert.equal(samples[2].relative.y,0);
});

test('accepts a one-day boundary interval', () => {
  const samples = model.samplePair('earth','venus',new Date('2026-01-01T00:00:00Z'),1,2,
    () => ({x:1,y:0}));
  assert.equal(samples.length,2);
  assert.equal(samples.at(-1).elapsedDays,1);
});

test('samples a 300-year window and includes its final marker', () => {
  const start = new Date('2026-01-01T00:00:00Z');
  const samples = model.samplePair('earth','jupiter',start,109574,2,
    (key,date) => ({x:key === 'earth' ? 1 : 5,
      y:key === 'earth' ? 0 : (date.getTime() - start.getTime()) / 86400000}));
  assert.equal(samples.length,54788);
  assert.equal(samples.at(-1).elapsedDays,109574);
  assert.equal(samples.at(-1).relative.y,109574);
});

test('returns no samples for invalid pairs, ranges, positions, or adapters', () => {
  const start = new Date('2026-01-01T00:00:00Z');
  const position = () => ({x:1,y:0});
  assert.deepEqual(Array.from(model.samplePair('earth','earth',start,4,2,position)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',start,0,2,position)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',start,200001,2,position)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',start,4,0,position)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',new Date(NaN),4,2,position)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',start,4,2,() => null)),[]);
  assert.deepEqual(Array.from(model.samplePair('earth','mars',start,4,2,null)),[]);
});

test('adapts historical connector spacing to synodic period and caps line density', () => {
  const earth = {a:[1,0]};
  const venus = {a:[0.723,0]};
  const jupiter = {a:[5.203,0]};
  const saturn = {a:[9.537,0]};
  const duration = 173124;
  const venusInterval = model.getTraceIntervalDays(earth,venus,duration,24,600);
  const jupiterInterval = model.getTraceIntervalDays(earth,jupiter,duration,24,600);
  const saturnInterval = model.getTraceIntervalDays(jupiter,saturn,duration,24,600);
  assert.equal(venusInterval,duration / 600);
  assert.equal(jupiterInterval,duration / 600);
  assert.ok(saturnInterval > 300 && saturnInterval < 305);
  assert.equal(model.getTraceIntervalDays(earth,venus,duration,0,600),0);
  assert.equal(model.getTraceIntervalDays({a:[0]},venus,duration,24,600),0);
});

test('calculates synodic periods for inner and outer planet pairs', () => {
  const earth = {a:[1,0]};
  const venus = {a:[0.723,0]};
  const jupiter = {a:[5.203,0]};
  const saturn = {a:[9.537,0]};
  const venusPeriod = model.getSynodicPeriodDays(earth,venus);
  const jupiterSaturnPeriod = model.getSynodicPeriodDays(jupiter,saturn);
  assert.ok(venusPeriod > 582 && venusPeriod < 584);
  assert.ok(jupiterSaturnPeriod > 7250 && jupiterSaturnPeriod < 7270);
  assert.equal(model.getSynodicPeriodDays(earth,{a:[0]}),0);
});

test('timeline duration reaches the last two-day sample within the configured end year', () => {
  const start = new Date('2026-12-18T15:55:00Z');
  const duration = model.getDurationThroughYear(start,2500,2);
  const end = new Date(start.getTime() + duration * 86400000);
  assert.equal(end.getUTCFullYear(),2500);
  assert.equal(duration % 2,0);
  assert.equal(model.getDurationThroughYear(new Date('2027-01-01T00:00:00Z'),2026,2),0);
  assert.equal(model.getDurationThroughYear(new Date(NaN),2500,2),0);
});
