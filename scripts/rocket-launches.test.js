const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {test} = require('node:test');
const feed = require('../js/services/rocket-launch-feed');

const root = path.join(__dirname,'..');
const snapshot = JSON.parse(fs.readFileSync(path.join(root,'assets/rocket-launches/week.json'),'utf8'));
const scripts = vm.createContext({window:{}});
for (const name of ['js/cards/rocket-launches.js','js/data/rocket-launches-copy.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),scripts);
}
const {mapPoint,mapPins} = scripts.window.PLANETENUHR_ROCKET_LAUNCHES;

test('the static feed is sourced, valid, and requested on the app origin', async () => {
  assert.equal(feed.validate(snapshot),snapshot);
  assert.equal(snapshot.source,'Launch Library 2 · The Space Devs');
  const loaded = await feed.load('assets/rocket-launches/week.json',async (url,options) => {
    assert.equal(url,'assets/rocket-launches/week.json');
    assert.equal(options.mode,'same-origin');
    return Response.json(snapshot);
  });
  assert.deepEqual(loaded,snapshot);
  assert.throws(() => feed.validate({...snapshot,launches:[{id:'incomplete'}]}),/Invalid launch/);
  await assert.rejects(feed.load('feed',async () => new Response('',{status:503})),/503/);
});

test('the feed respects current time, open windows, and expired snapshots', () => {
  const dated = {
    until:'2026-12-06T12:00:00Z',
    launches:[
      {id:'past',net:'2026-11-29T09:00:00Z',precision:'Minute'},
      {id:'open',net:'2026-11-29T10:00:00Z',precision:'Minute',window:{end:'2026-11-29T13:00:00Z'}},
      {id:'later',net:'2026-11-30T02:00:00Z',precision:'Minute'},
      {id:'day-only',net:'2026-11-29T00:00:00Z',precision:'Day'}
    ]
  };
  assert.deepEqual(feed.upcoming(dated,Date.parse('2026-11-29T12:00Z')).map(item => item.id),['open','later','day-only']);
  assert.deepEqual(feed.upcoming(dated,Date.parse(dated.until)),[]);
  assert.deepEqual(feed.upcoming(null,Date.now()),[]);
});

test('the map projects known coordinates and separates tightly spaced touch targets', () => {
  const origin = mapPoint({latitude:0,longitude:0});
  assert.equal(origin.x,50);
  assert.equal(origin.y,50);
  assert.ok(mapPoint({latitude:90,longitude:-180}).x < 6);
  assert.ok(mapPoint({latitude:-90,longitude:180}).y > 94);
  const placements = mapPins([origin,origin,origin],280,140);
  assert.equal(placements[0].x,140);
  assert.ok(placements.every(pin => pin.anchorX === 140 && pin.anchorY === 70));
  assert.ok(placements.every((pin,index) => placements.slice(index+1).every(other =>
    Math.max(Math.abs(pin.x - other.x),Math.abs(pin.y - other.y)) >= 44)));
  assert.equal(mapPins([],280,140).length,0);
});

test('all dashboard languages cover the launch card copy contract', () => {
  const packs = scripts.window.PLANETENUHR_ROCKET_LAUNCH_COPY;
  const keys = Object.keys(packs.de).sort();
  for (const language of ['de','en','fr']) {
    assert.deepEqual(Object.keys(packs[language]).sort(),keys);
    assert.match(packs[language].manyStarts,/\{count\}/);
    assert.match(packs[language].provisional,/\{time\}/);
  }
});
