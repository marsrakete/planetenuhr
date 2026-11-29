const assert = require('node:assert/strict');
const {mkdtemp,readFile,writeFile,unlink,rmdir} = require('node:fs/promises');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const {test} = require('node:test');
const {buildSnapshot,refresh} = require('./update-rocket-launches');

const now = new Date('2026-11-29T06:00:00Z');

/** Creates a minimal Launch Library record for a UTC start. @param {object} [changes] Overrides. @returns {object} Fixture. */
function record(changes = {}) {
  return {
    id:'confirmed', name:'Demo launch', status:{abbrev:'Go'}, net:'2026-11-29T11:42:00Z',
    net_precision:{name:'Minute'}, rocket:{configuration:{full_name:'Demo rocket'}},
    pad:{name:'Demo pad',latitude:'28.56',longitude:'-80.57',location:{id:12,name:'Demo location'}},
    ...changes
  };
}

test('confirmed starts, windows and uncertain clock times remain distinct', () => {
  const snapshot = buildSnapshot([
    record(),
    record({id:'estimate', net:'2026-11-30T18:40:00Z', net_precision:{name:'Hour'},
      status:{abbrev:'TBC'},window_start:'2026-11-30T18:20:00Z',window_end:'2026-11-30T20:10:00Z'}),
    record({id:'date-only',net:'2026-12-01T00:00:00Z',net_precision:{name:'Day'},pad:null}),
    record({id:'complete',status:{abbrev:'Success'}}),
    record({id:'in-eight-days',net:'2026-12-07T11:00:00Z'})
  ],now);
  assert.equal(snapshot.launches.length,3);
  const [confirmed, estimate, dateOnly] = snapshot.launches;
  assert.equal(confirmed.countdownAt,'2026-11-29T11:42:00.000Z');
  assert.deepEqual(confirmed.site.position,{latitude:28.56,longitude:-80.57});
  assert.equal(estimate.countdownAt,null);
  assert.equal(estimate.window.end,'2026-11-30T20:10:00.000Z');
  assert.equal(dateOnly.countdownAt,null);
  assert.equal(dateOnly.site.position,null);
  assert.equal(snapshot.until,'2026-12-06T06:00:00.000Z');
});

test('a newer time for the same launch replaces the old time and empty weeks are valid', () => {
  const afterDelay = record({net:'2026-11-30T04:00:00Z',status:{abbrev:'TBC'}});
  const snapshot = buildSnapshot([record(),afterDelay],now);
  assert.deepEqual(snapshot.launches.map(launch => launch.net),['2026-11-30T04:00:00.000Z']);
  assert.equal(snapshot.launches[0].countdownAt,null);
  assert.deepEqual(buildSnapshot([],now).launches,[]);
});

test('HTTP 429, malformed or incomplete data leave the last successful file intact', async t => {
  const folder = await mkdtemp(join(tmpdir(),'planetenuhr-launch-test-'));
  const output = join(folder,'launches.json');
  t.after(async () => {await unlink(output); await rmdir(folder);});
  await writeFile(output,'previous snapshot');
  await assert.rejects(refresh(output,{now,fetchPage:async()=>new Response('',{status:429})}),/HTTP 429/);
  await assert.rejects(refresh(output,{now,fetchPage:async()=>Response.json({error:'invalid'})}),/Invalid/);
  await assert.rejects(refresh(output,{now,fetchPage:async()=>Response.json({count:1,next:null,results:[]})}),/Incomplete/);
  assert.equal(await readFile(output,'utf8'),'previous snapshot');
  await refresh(output,{now,fetchPage:async()=>Response.json({count:0,next:null,results:[]})});
  assert.deepEqual(JSON.parse(await readFile(output,'utf8')).launches,[]);
});
