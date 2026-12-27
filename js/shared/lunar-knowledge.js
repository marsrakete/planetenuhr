window.PLANETENUHR_LUNAR = (() => {
  'use strict';

  /** Projects geographic lunar coordinates onto a north-up orthographic disc.
   * @param {number} latitude Degrees north, between -90 and 90.
   * @param {number} longitude Degrees east, between -180 and 180.
   * @param {number} [center=0] Central longitude in degrees east.
   * @returns {{x:number,y:number,visible:boolean}|null} Unit-disc coordinates, or null for invalid input.
   */
  function project(latitude,longitude,center=0){
    if (![latitude,longitude,center].every(Number.isFinite) || Math.abs(latitude)>90 || Math.abs(longitude)>180) return null;
    const lat=latitude*Math.PI/180;
    const lon=(longitude-center)*Math.PI/180;
    return {x:Math.cos(lat)*Math.sin(lon),y:-Math.sin(lat),visible:Math.cos(lat)*Math.cos(lon)>=-1e-10};
  }

  /** Describes one template-supported SVG primitive.
   * @param {string} tag Primitive name. @param {object} attrs SVG attributes.
   * @param {string|object} [text] Plain or localized label. @returns {object} Drawing instruction.
   */
  function shape(tag,attrs,text){
    const result={tag,attrs};
    if (text!==undefined) result.text=text;
    return result;
  }

  /** Creates a label at a fixed diagram coordinate.
   * @param {number} x Horizontal position. @param {number} y Baseline.
   * @param {string|object} value Text. @param {number} [size=13] Font size.
   * @returns {object} SVG text instruction.
   */
  function label(x,y,value,size=13){return shape('text',{x,y,'font-size':size},value);}

  /** Builds the common geographic lunar surface and coordinate grid.
   * @param {object} data Lunar geographic configuration.
   * @param {number} cx Disc centre x. @param {number} cy Disc centre y.
   * @param {number} radius Disc radius. @param {number} center Central longitude.
   * @returns {object[]} Template-supported surface instructions.
   */
  function surface(data,cx,cy,radius,center){
    const result=[];
    if (center===0){
      const moon=shape('g',{transform:'translate('+cx+' '+cy+')'});
      moon.body='moon';
      moon.radius=radius;
      result.push(moon);
    }else{
      const moon=shape('g',{transform:'translate('+cx+' '+cy+')'});
      moon.body='moonFarSide';
      moon.radius=radius;
      result.push(moon);
    }
    for (const longitude of [-60,-30,0,30,60]){
      const points=[];
      for(let latitude=-90;latitude<=90;latitude+=5){
        const p=project(latitude,longitude);
        points.push((cx+p.x*radius).toFixed(2)+' '+(cy+p.y*radius).toFixed(2));
      }
      result.push(shape('path',{d:'M '+points.join(' L '),fill:'none',stroke:'#34425b',opacity:.24,'stroke-width':.7}));
    }
    for(const latitude of [-60,-30,0,30,60]){
      const y=cy-Math.sin(latitude*Math.PI/180)*radius;
      const width=Math.cos(latitude*Math.PI/180)*radius;
      result.push(shape('line',{x1:cx-width,y1:y,x2:cx+width,y2:y,stroke:'#34425b',opacity:.24,'stroke-width':.7}));
    }
    result.push(label(cx-4,cy-radius-10,'N',12));
    return result;
  }

  /** Builds numbered teaching maps from the shared geographic basis.
   * @param {object} data Coordinates, labels and surface features.
   * @param {string} kind One of craters, apollo or robots.
   * @returns {object} Scene with localized caption and every numbered legend visible in print.
   */
  function mapScene(data,kind){
    const items=data[kind];
    const shapes=[];
    const robots=kind==='robots';
    let radius=114;
    let cy=146;
    let centers=[0];
    let xs=[180];
    let legendY=310;
    if(robots){radius=75;cy=113;centers=[0,180];xs=[91,269];legendY=237;}
    for(const [index,center] of centers.entries()){
      const cx=xs[index];
      shapes.push(...surface(data,cx,cy,radius,center));
      let side=data.labels.near;
      if(center===180) side=data.labels.far;
      shapes.push(label(cx-radius,cy+radius+22,side,10));
      for(const [i,item] of items.entries()){
        const p=project(item.lat,item.lon,center);
        if(!p.visible) continue;
        const x=cx+p.x*radius;
        const y=cy+p.y*radius;
        let marker=shape('circle',{cx:x,cy:y,r:4,fill:'#ffd36a',stroke:'#152743','stroke-width':1});
        if(item.type==='sample') marker=shape('rect',{x:x-4,y:y-4,width:8,height:8,fill:'#7ae3cc',stroke:'#152743','stroke-width':1});
        if(item.type==='impact') marker=shape('path',{d:'M '+(x-4)+' '+(y-4)+' L '+(x+4)+' '+(y+4)+' M '+(x+4)+' '+(y-4)+' L '+(x-4)+' '+(y+4),stroke:'#ffb49a','stroke-width':2,fill:'none'});
        shapes.push(marker);
        const target=shape('circle',{cx:x,cy:y,r:11,fill:'transparent',stroke:'transparent','stroke-width':2});
        target.lunarPoint=String(i+1);
        target.lunarName=item.name;
        shapes.push(target);
        let dx=11;
        let dy=-12;
        if(kind==='apollo' && i===1){dx=-25;dy=-17;}
        if(kind==='apollo' && i===2){dx=-9;dy=24;}
        if(kind==='apollo' && i===4){dx=10;dy=22;}
        if(kind==='craters' && i===5){dx=-22;dy=20;}
        if(robots && i===5){dx=12;dy=-8;}
        shapes.push(shape('line',{x1:x,y1:y,x2:x+dx,y2:y+dy,stroke:'#23324c','stroke-width':.9}));
        shapes.push(shape('circle',{cx:x+dx,cy:y+dy-3,r:8,fill:'#152743',stroke:'#ffd36a','stroke-width':.7}));
        shapes.push(shape('text',{x:x+dx,y:y+dy+1,'text-anchor':'middle','font-size':11,fill:'#fff'},String(i+1)));
      }
    }
    for(const [i,item] of items.entries()){
      let name=item.name;
      if(item.approximate) name+=' ≈';
      const value={de:name,en:name,fr:name};
      const detail={de:'',en:'',fr:''};
      if(kind==='craters'){
        value.de=name.replace('Copernicus','Kopernikus');
        value.fr=name.replace('Copernicus','Copernic').replace('Plato','Platon').replace('Aristarchus','Aristarque');
        for(const lang of ['de','en','fr'])detail[lang]='Ø '+item.diameter+' km';
      }
      if(item.year){for(const lang of ['de','en','fr'])detail[lang]=String(item.year);}
      const x=14+(i%2)*172;
      const y=legendY-14+Math.floor(i/2)*68;
      const hit=shape('rect',{x,y,width:160,height:60,rx:10,fill:'#1b2c45',stroke:'#3d5270','stroke-width':1});
      hit.lunarPoint=String(i+1);
      hit.lunarName=item.name;
      shapes.push(hit);
      shapes.push(shape('circle',{cx:x+17,cy:y+20,r:9,fill:'#ffd36a',class:'lunar-legend-label'}));
      shapes.push(shape('text',{x:x+17,y:y+24,'font-size':11,'text-anchor':'middle',fill:'#152743',class:'lunar-legend-label'},String(i+1)));
      const legend=label(x+32,y+24,value,12);
      legend.attrs.class='lunar-legend-label';
      shapes.push(legend);
      const subtitle=label(x+12,y+46,detail,12);
      subtitle.attrs.class='lunar-legend-label';
      shapes.push(subtitle);
      if(item.type){
        const type=label(x+51,y+46,data.labels[item.type],9);
        type.attrs.class='lunar-legend-label';
        shapes.push(type);
      }
    }
    const bottom=legendY+Math.ceil(items.length/2)*68;
    shapes.push(label(18,bottom+8,data.labels.mapNote,10));
    let id='moon-craters';
    if(kind==='apollo') id='moon-apollo-sites';
    else if(robots) id='moon-robot-sites';
    const caption=data.mapCaptions[id];
    return {viewBox:'0 0 360 '+(bottom+27),caption,shapes,lunarMap:true};
  }

  /** Registers all nine lunar articles and their diagrams with the existing knowledge collections.
   * @param {object} data Geographic lunar configuration.
   * @param {object[]} texts Three-language article records.
   * @param {object} knowledge Existing article collection.
   * @param {object} graphics Existing scene collection.
   * @returns {void} Registers each entry once, creates its scene and applies the shared reading order.
   */
  function register(data,texts,knowledge,graphics){
    for(const [i,record] of texts.entries()){
      if(knowledge.entries.some(entry=>entry.id===record.id)) continue;
      const related=[];
      for(const offset of [1,2]) related.push(texts[(i+offset)%texts.length].id);
      const date=data.reviewedOn;
      let reviewIntervalMonths=data.reviewIntervalMonths;
      if(['moon-habitat','moon-oxygen','moon-helium3'].includes(record.id)){
        reviewIntervalMonths=data.technologyReviewMonths;
      }
      const review={science:date,graphics:date,sources:date,
        language:{de:date,en:date,fr:date},reviewIntervalMonths};
      knowledge.entries.push({id:record.id,kind:'solar_system',reviewedOn:date,review,
        texts:{de:record.de,en:record.en,fr:record.fr},related,
        sources:data.sources[record.id]});
      graphics.entries[record.id]=record.id;
      let scene;
      if(record.id==='moon-craters')scene=mapScene(data,'craters');
      else if(record.id==='moon-apollo-sites')scene=mapScene(data,'apollo');
      else if(record.id==='moon-robot-sites')scene=mapScene(data,'robots');
      else scene=data.concepts[record.id];
      graphics.scenes[record.id]=scene;
    }
    // All articles are now present, so the common reading sequence can be applied.
    const positions = new Map(knowledge.readingOrder.map((id,index) => [id,index]));
    if (positions.size !== knowledge.entries.length || positions.size !== knowledge.readingOrder.length ||
        knowledge.entries.some(entry => !positions.has(entry.id))) {
      throw new Error('Knowledge reading order must contain every article exactly once');
    }
    knowledge.entries.sort((a,b) => positions.get(a.id) - positions.get(b.id));
  }
  return {project,register};
})();
window.PLANETENUHR_LUNAR.register(window.PLANETENUHR_LUNAR_KNOWLEDGE,window.PLANETENUHR_LUNAR_TEXTS,
  window.PLANETENUHR_MNEMONICS,window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG);
