const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const realm=vm.createContext({window:{}});
for(const name of ['data/mnemonics-config','data/sky-knowledge-graphics-config','data/lunar-knowledge-config','data/lunar-knowledge-texts','shared/lunar-knowledge']){
  vm.runInContext(fs.readFileSync(path.join(root,'js',name+'.js'),'utf8'),realm);
}
const lunar=realm.window.PLANETENUHR_LUNAR;
const data=realm.window.PLANETENUHR_LUNAR_KNOWLEDGE;
const graphics=realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG;

/** Verifies review coverage, mapped hemispheres and the two electrolysis outputs.
 * No parameters. @returns {void}
 */
function verifyLunarReview(){
  const entries=realm.window.PLANETENUHR_MNEMONICS.entries;
  for(const record of realm.window.PLANETENUHR_LUNAR_TEXTS){
    const entry=entries.find(item=>item.id===record.id);
    let months=12;
    if(['moon-habitat','moon-oxygen','moon-helium3'].includes(record.id))months=6;
    assert.equal(entry.review.reviewIntervalMonths,months);
    for(const lang of ['de','en','fr'])assert.equal(entry.review.language[lang],entry.reviewedOn);
  }
  for(const site of data.robots){
    const farSide=site.name==='Chang’e 4';
    assert.equal(lunar.project(site.lat,site.lon,180).visible,farSide);
    assert.equal(lunar.project(site.lat,site.lon,0).visible,!farSide);
  }
  const labels=graphics.scenes['moon-oxygen'].shapes.map(shape=>shape.text);
  assert.ok(labels.includes('A') && labels.includes('B'));
  assert.ok(!labels.includes('4'));
}
test('Lunar reviews, lander hemispheres and electrolysis products',verifyLunarReview);

test('orthographic lunar maps preserve north/east, limb and far-side visibility',()=>{
  const origin=lunar.project(0,0);
  assert.equal(origin.x,0);
  assert.ok(Math.abs(origin.y)<1e-12);
  assert.equal(origin.visible,true);
  assert.ok(lunar.project(45,30).x>0);
  assert.ok(lunar.project(45,30).y<0);
  assert.equal(lunar.project(0,180).visible,false);
  assert.equal(lunar.project(0,180,180).visible,true);
  assert.ok(Math.abs(lunar.project(0,90).x-1)<1e-12);
  for(const args of [[91,0],[0,181],[NaN,0],[0,'23'],[null,0]])assert.equal(lunar.project(...args),null);
});

test('six Apollo sites retain measured coordinates and all lunar articles register once',()=>{
  assert.equal(data.apollo.length,6);
  assert.equal(data.apollo[0].lat,.67416);
  assert.equal(data.apollo[5].lon,30.7723);
  assert.ok(data.apollo.every(site=>lunar.project(site.lat,site.lon).visible));
  assert.equal(data.robots.find(site=>site.name==='Chang’e 4').lon,177.5885);
  assert.equal(data.robots.find(site=>site.name==='LCROSS / Centaur').lon,-48.7093);
  const entries=realm.window.PLANETENUHR_MNEMONICS;
  const count=entries.entries.length;
  lunar.register(data,realm.window.PLANETENUHR_LUNAR_TEXTS,entries,graphics);
  assert.equal(entries.entries.length,count);
  assert.equal(count,100);
  for(const kind of ['craters','apollo','robots']){
    let id='moon-'+kind;
    if(kind==='apollo')id='moon-apollo-sites';
    if(kind==='robots')id='moon-robot-sites';
    const scene=graphics.scenes[id];
    assert.ok(scene.shapes.some(shape=>shape.body==='moon'));
    assert.equal(scene.shapes.filter(shape=>shape.lunarPoint).length,12);
    for(const point of data[kind])assert.ok(scene.shapes.some(shape=>shape.lunarName===point.name));
  }
});
