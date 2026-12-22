const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');

/** Loads the application's shared lunar projection for offline artwork generation.
 * No parameters. @returns {Function} Validated orthographic coordinate projector.
 */
function sharedProjection(){
  const realm=vm.createContext({window:{}});
  for(const name of ['data/mnemonics-config','data/sky-knowledge-graphics-config','data/lunar-knowledge-config','data/lunar-knowledge-texts','shared/lunar-knowledge']){
    vm.runInContext(fs.readFileSync(path.join(root,'js',name+'.js'),'utf8'),realm);
  }
  return realm.window.PLANETENUHR_LUNAR.project;
}

/** Formats SVG coordinates reproducibly.
 * @param {number} value Finite coordinate. @returns {string} Two decimal places.
 */
function number(value){return value.toFixed(2);}

/** Projects the nominal circular rim of a geographic feature onto the far-side disc.
 * @param {object} feature Centre latitude/longitude and diameter in kilometres.
 * @param {Function} project Shared geographic projection.
 * @param {number} [fraction=1] Fraction of the nominal rim radius.
 * @returns {string} Closed SVG path, or an empty string when hidden.
 */
function outline(feature,project,fraction=1){
  const rad=Math.PI/180;
  const lat=feature.latitude*rad,lon=feature.longitude*rad;
  const distance=feature.diameter/2/1737.4*fraction;
  const points=[];
  for(let degree=0;degree<360;degree+=12){
    const bearing=degree*rad;
    const phi=Math.asin(Math.sin(lat)*Math.cos(distance)+Math.cos(lat)*Math.sin(distance)*Math.cos(bearing));
    const lambda=lon+Math.atan2(Math.sin(bearing)*Math.sin(distance)*Math.cos(lat),Math.cos(distance)-Math.sin(lat)*Math.sin(phi));
    const longitude=((lambda/rad+540)%360)-180;
    const p=project(phi/rad,longitude,180);
    if(p?.visible)points.push(number(64+p.x*55)+' '+number(64+p.y*55));
  }
  if(points.length<3)return '';
  return 'M '+points.join(' L ')+' Z';
}

/** Escapes feature names in SVG attributes.
 * @param {string} value Source label. @returns {string} XML-safe text.
 */
function escapeXml(value){return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');}

/** Generates the editable far-side SVG template using surveyed feature centres.
 * @param {object} data Reviewed USGS feature catalogue subset and provenance.
 * @param {Function} project Shared lunar projection.
 * @returns {string} Self-contained HTML template with privateable SVG paint references.
 */
function renderTemplate(data,project){
  if(!Array.isArray(data.features) || data.features.length===0)throw new TypeError('Expected lunar features');
  const result=[`<template id="moonFarSideGlobeTemplate">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" class="moon-globe moon-farside-globe" stroke="none">
    <!-- Generated from js/data/moon-farside-features.json by scripts/build-moon-farside.cjs.
         North up, central meridian 180 E. Real feature centres; stylized rims and shading. -->
    <defs>
      <clipPath id="farside-clip"><circle cx="64" cy="64" r="55" /></clipPath>
      <radialGradient id="farside-land" cx="42%" cy="37%" r="66%">
        <stop stop-color="#fffcef" /><stop offset=".7" stop-color="#deddd6" /><stop offset="1" stop-color="#adb0b3" />
      </radialGradient>
      <linearGradient id="farside-floor" x2=".5" y2="1"><stop stop-color="#a9aaa4" /><stop offset="1" stop-color="#7d858a" /></linearGradient>
      <radialGradient id="farside-edge"><stop offset=".84" stop-color="#26394b" stop-opacity="0" /><stop offset="1" stop-color="#26394b" stop-opacity=".36" /></radialGradient>
    </defs>
    <g clip-path="url(#farside-clip)">
      <circle cx="64" cy="64" r="55" fill="url(#farside-land)" data-body-disc="" />
      <g data-moon-surface="">`];
  // The ancient SPA basin has a complex boundary. A broad tint conveys its extent without a false sharp rim.
  const basin={latitude:-53,longitude:-169,diameter:2500};
  result.push('        <path data-feature="South Pole-Aitken" d="'+outline(basin,project)+'" fill="#8f938d" opacity=".26" />');
  result.push('        <path d="'+outline(basin,project,.82)+'" fill="#9c9f96" opacity=".13" />');
  for(const f of data.features.filter(feature=>feature.type==='AA')){
    const p=project(f.latitude,f.longitude,180);
    if(!p?.visible)continue;
    const d=outline(f,project);
    if(!d)continue;
    const x=64+p.x*55,y=64+p.y*55;
    let rim=.25;
    if(f.diameter>150)rim=.4;
    result.push('        <g data-crater="'+escapeXml(f.name)+'">');
    result.push('          <path d="'+d+'" fill="#aeb0a9" fill-opacity=".3" stroke="#8c918d" stroke-width="'+rim+'" />');
    result.push('          <path d="'+outline(f,project,.78)+'" fill="#d5d5ca" fill-opacity=".35" stroke="#f7f4e9" stroke-opacity=".65" stroke-width=".18" />');
    if(f.diameter>90)result.push('          <path d="M '+number(x-.6)+' '+number(y+.45)+' l .55 -1.05 l .8 .9 Z" fill="#f2eee0" opacity=".8" />');
    result.push('        </g>');
  }
  for(const f of data.features.filter(feature=>feature.type==='ME')){
    const name=f.name.replace('Mare ','');
    result.push('        <path data-mare="'+escapeXml(name)+'" d="'+outline(f,project)+'" fill="url(#farside-floor)" stroke="#bfc0b6" stroke-width=".4" />');
  }
  const tsiolkovskiy=data.features.find(feature=>feature.name==='Tsiolkovskiy');
  if(tsiolkovskiy){
    const p=project(tsiolkovskiy.latitude,tsiolkovskiy.longitude,180);
    result.push('        <path data-feature="Tsiolkovskiy" d="'+outline(tsiolkovskiy,project,.77)+'" fill="url(#farside-floor)" stroke="#c6c7bc" stroke-width=".3" />');
    result.push('        <path d="M '+number(64+p.x*55-1)+' '+number(64+p.y*55+.5)+' l .8 -1.8 l 1.1 1.6 Z" fill="#fff9e8" />');
  }
  result.push(`      </g>
      <circle cx="64" cy="64" r="55" fill="url(#farside-edge)" />
      <path data-moon-shadow="" class="moon-night" />
    </g>
  </svg>
</template>`);
  return result.join('\n');
}

/** Rebuilds the registered far-side template in the common artwork file.
 * No parameters. @returns {void} Writes the reproducible local SVG template.
 */
function build(){
  const data=JSON.parse(fs.readFileSync(path.join(root,'js/data/moon-farside-features.json'),'utf8'));
  const file=path.join(root,'templates/celestial-bodies.html');
  const original=fs.readFileSync(file,'utf8');
  const template=renderTemplate(data,sharedProjection());
  const pattern=/<template id="moonFarSideGlobeTemplate">[\s\S]*?<\/template>/;
  let output;
  if(pattern.test(original))output=original.replace(pattern,()=>template);
  else output=original.trimEnd()+'\n\n'+template+'\n';
  fs.writeFileSync(file,output);
  console.log('Built lunar far side from '+data.features.length+' reviewed features');
}
if(require.main===module)build();
module.exports={outline,renderTemplate,sharedProjection};
