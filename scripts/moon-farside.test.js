const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {outline,renderTemplate,sharedProjection}=require('./build-moon-farside.cjs');
const data=require('../js/data/moon-farside-features.json');
const project=sharedProjection();

test('far-side artwork is reproducible and uses surveyed landmarks on the correct hemisphere',()=>{
  const template=renderTemplate(data,project);
  const source=fs.readFileSync(path.join(__dirname,'../templates/celestial-bodies.html'),'utf8');
  assert.ok(source.includes(template));
  assert.equal((template.match(/data-body-disc=/g)||[]).length,1);
  for(const name of ['Tsiolkovskiy','Mare Moscoviense','Mare Ingenii','Korolev','Hertzsprung','Apollo']){
    const feature=data.features.find(item=>item.name===name);
    assert.ok(feature,name);
    const position=project(feature.latitude,feature.longitude,180);
    assert.ok(position.visible);
    assert.match(outline(feature,project),/^M .+ Z$/);
    assert.ok(!/NaN|Infinity/.test(template));
  }
  const moscoviense=data.features.find(item=>item.name==='Mare Moscoviense');
  const p=project(moscoviense.latitude,moscoviense.longitude,180);
  assert.ok(p.x<0 && p.y<0,'Moscoviense belongs above and left of the centre');
  assert.equal(outline({latitude:0,longitude:0,diameter:50},project),'');
  assert.throws(()=>renderTemplate({},project),/Expected lunar features/);
});
