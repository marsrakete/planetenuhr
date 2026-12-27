const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const realm = vm.createContext({ window:{} });
for (const file of ['js/data/mnemonics-config.js', 'js/data/sky-knowledge-graphics-config.js', 'js/data/lunar-knowledge-config.js', 'js/data/lunar-knowledge-texts.js', 'js/shared/lunar-knowledge.js', 'js/data/celestial-bodies-config.js', 'js/cards/sky-knowledge.js', 'js/data/translations.js', 'js/data/card-help-config.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), realm, {filename:file});
}
const entries = realm.window.PLANETENUHR_MNEMONICS.entries;
/** Verifies coverage and prerequisite ordering in the common app/book catalogue.
 * No parameters. @returns {void}
 */
function readingSequence(){
  const ids = Array.from(entries, entry => entry.id);
  assert.deepEqual(ids, Array.from(realm.window.PLANETENUHR_MNEMONICS.readingOrder));
  assert.equal(new Set(ids).size, 100);
  assert.deepEqual(ids.slice(0, 3), ['meteor-terms', 'compass', 'polaris-north']);
  for (const [before, after] of [['weight-on-worlds', 'gravitational-constant'],
    ['stellar-fusion', 'supernovae'], ['cosmological-redshift', 'hubble-constant'],
    ['hubble-constant', 'hubble-tension'], ['radio-reach', 'drake-equation'],
    ['binary-stars', 'stellar-mass-transfer'], ['stellar-mass-transfer', 'novae'],
    ['white-dwarf', 'novae'], ['star-formation', 'stellar-fusion'],
    ['moon-tidal-locking', 'moon-libration'], ['quasars', 'blazars'],
    ['exoplanet-detection', 'habitable-zone']]) {
    assert.ok(ids.indexOf(before) < ids.indexOf(after), before + ' before ' + after);
  }
}
test('Common reading sequence starts with observations and introduces prerequisites first', readingSequence);
const {reviewReport} = require('./check-knowledge-sources.cjs');

/** Checks real dates and the catalogue getter after adding cards. No parameters. @returns {void} */
function validateCatalogue() {
  const catalogue = realm.window.PLANETENUHR_MNEMONICS;
  assert.doesNotThrow(() => reviewReport(entries));
  assert.equal(catalogue.reviewedOn, entries.map(entry => entry.reviewedOn).sort()[0]);
  const sample = Object.create(catalogue);
  sample.entries = [];
  assert.equal(sample.reviewedOn, null);
  sample.entries.push({reviewedOn:'2026-03-01'}, {reviewedOn:'2026-02-01'});
  assert.equal(sample.reviewedOn, '2026-02-01');
  sample.entries.push({});
  assert.equal(sample.reviewedOn, null);
}
test('Review dates are valid and catalogue includes later additions', validateCatalogue);
const cyclicIndex = realm.window.PLANETENUHR_KNOWLEDGE.cyclicIndex;
test('Carbon diagram shows three neighbours in graphite and four in diamond', () => {
  const scene = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['cosmic-carbon'];
  const bonds = [];
  for (const shape of scene.shapes) {
    if (shape.tag === 'path' && shape.attrs.d.startsWith('M 180 70 L ')) {
      bonds.push(shape.attrs.d.match(/M 180 70 L /g).length);
    }
    if (shape.tag === 'path' && shape.attrs.d.startsWith('M 300 69 L ')) {
      bonds.push(shape.attrs.d.match(/M 300 69 L /g).length);
    }
  }
  assert.deepEqual(bonds, [3, 4]);
});

test('100 reviewed entries have unique ids, supported categories and complete language packs', () => {
  assert.equal(entries.length, 100);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  for (const [kind,count] of [['mnemonic',11],['planet',14],['solar_system',26],['star',22],['extreme',8],['material',3],['life',6],['cosmology',8],['physics',2]]) {
    assert.equal(entries.filter(entry => entry.kind === kind).length, count);
  }
  for (const entry of entries) {
    assert.ok(entry.id);
    for (const area of ['science', 'graphics', 'sources']) {
      assert.equal(entry.review[area], entry.reviewedOn, entry.id + ' ' + area);
    }
    assert.ok(entry.review.reviewIntervalMonths > 0, entry.id);
    for (const language of ['de','en','fr']) {
      assert.equal(entry.review.language[language], entry.reviewedOn, entry.id + ' ' + language);
      const copy = entry.texts[language];
      assert.ok(copy.title && copy.explanation, entry.id + ' ' + language);
      for (const [key,value] of Object.entries(copy)) {
        if (key === 'facts') {
          assert.ok(Array.isArray(value) && value.length > 0);
          for (const pair of value) {
            assert.equal(pair.length, 2);
            assert.ok(pair.every(part => typeof part === 'string' && part.trim()));
          }
        } else {
          assert.ok(typeof value === 'string' && value.trim());
          assert.ok(!/undefined|NaN|\{\w+\}/.test(value));
        }
      }
      if (entry.original && entry.original.language !== language) {
        assert.ok(copy.subtitle, entry.id + ' needs a translated subtitle in ' + language);
      }
    }
    assert.ok(entry.sources.length);
    for (const source of entry.sources) {
      assert.ok(source.label);
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:');
    }
  }
});
test('all moon orientation rules carry visible caveats and own wording is marked separately', () => {
  for (const id of ['moon-brackets','moon-quarters-fr']) {
    const entry = entries.find(item => item.id === id);
    for (const language of ['de','en','fr']) {
      assert.ok(entry.texts[language].note);
    }
  }
  assert.equal(entries.filter(entry => entry.ownWording).length, 3);
  assert.equal(entries.find(entry => entry.id === 'planet-order-fr').original.language, 'fr');
});
/** Checks local mnemonics against the moon order without subtitles. No parameters. @returns {void} */
test('Galilean moons use a matching mnemonic in each language', () => {
  const entry = entries.find(item => item.id === 'galilean-moons');
  assert.equal(entry.original, undefined);
  for (const [language, phrase, order] of [
    ['de', 'Ich esse grüne Karotten.', 'I–E–G–K: Io, Europa, Ganymed, Kallisto.'],
    ['en', 'I Eat Green Carrots.', 'I–E–G–C: Io, Europa, Ganymede, Callisto.'],
    ['fr', 'Il est grand, Charles !', 'I–E–G–C : Io, Europe, Ganymède, Callisto.']
  ]) {
    const copy = entry.texts[language];
    assert.equal(copy.mnemonic, phrase);
    assert.ok(copy.explanation.startsWith(order));
    assert.equal(copy.subtitle, undefined);
  }
});
test('fixed sequence wraps in both directions and rejects invalid input', () => {
  const count = entries.length;
  const last = count - 1;
  const twoRoundsPlusOne = 2 * count + 1;
  assert.equal(cyclicIndex(3, 1, count), 4);
  assert.equal(cyclicIndex(3, -1, count), 2);
  assert.equal(cyclicIndex(0, -1, count), last);
  assert.equal(cyclicIndex(last, 1, count), 0);
  assert.equal(cyclicIndex(0, -twoRoundsPlusOne, count), last);
  assert.equal(cyclicIndex(last, twoRoundsPlusOne, count), 0);
  assert.equal(cyclicIndex(0, -1, 1), 0);
  assert.equal(cyclicIndex(0, 1, 1), 0);
  for (const args of [[0, 1, 0], [0, 1, -1], [0, 1, 1.5], [NaN, 1, count], [0, 0.5, count], ['0', 1, count]]) {
    assert.equal(cyclicIndex(...args), -1);
  }
});
test('card labels and help are available in all three languages', () => {
  for (const language of ['de','en','fr']) {
    const labels = realm.window.PLANETENUHR_TRANSLATIONS[language];
    for (const key of ['title_sky_knowledge','knowledge_next','knowledge_counter','knowledge_kind_mnemonic','knowledge_kind_planet','knowledge_kind_solar_system','knowledge_kind_star','knowledge_kind_extreme','knowledge_kind_material','knowledge_kind_life','knowledge_related','knowledge_sources','knowledge_own_wording']) {
      assert.ok(labels[key], language + ' ' + key);
    }
    assert.ok(labels.knowledge_counter.includes('{current}') && labels.knowledge_counter.includes('{total}'));
    assert.ok(realm.window.PLANETENUHR_CARD_HELP[language].cards.sky_knowledge.intro.length);
  }
});


test('every entry has a template-supported teaching diagram and complete localized captions', () => {
  const config = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG;
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.deepEqual(Object.keys(config.entries).sort(), Array.from(entries, entry => entry.id).sort());
  const allowedTags = ['circle', 'line', 'path', 'text', 'rect', 'ellipse', 'g'];
  const allowedAttrs = ['cx','cy','r','fill','stroke','stroke-width','stroke-dasharray','x1','y1','x2','y2','d','x','y','text-anchor','font-size','width','height','rx','ry','transform','class','opacity'];
  for (const scene of Object.values(config.scenes)) {
    for (const language of ['de','en','fr']) {
      assert.ok(scene.caption[language].trim());
    }
    if (scene.templateId) {
      assert.ok(html.includes('id="' + scene.templateId + '"'));
      assert.ok(scene.stages.length > 0);
    } else {
      assert.ok(scene.shapes.length);
    }
    for (const shape of scene.shapes) {
      assert.ok(allowedTags.includes(shape.tag));
      assert.ok(html.includes('id="knowledgeGraphic-' + shape.tag + '"'));
      if (shape.body) {
        assert.ok(Object.hasOwn(realm.window.PLANETENUHR_BODY_CONFIG, shape.body), shape.body);
        assert.ok(Number.isFinite(shape.radius) && shape.radius > 0);
      }
      if (shape.spacecraft) {
        assert.match(shape.spacecraft, /^voyager[12]$/);
        assert.ok(Number.isFinite(shape.size) && shape.size > 0);
      }
      if (shape.tag === 'g') {
        assert.notEqual(Boolean(shape.body), Boolean(shape.spacecraft));
        assert.match(shape.attrs.transform, /^translate\(/);
      }
      for (const [name,value] of Object.entries(shape.attrs)) {
        assert.ok(allowedAttrs.includes(name), name);
        assert.ok(typeof value === 'number' || typeof value === 'string');
        if (typeof value === 'number') assert.ok(Number.isFinite(value));
      }
      if (shape.tag === 'text') {
        if (typeof shape.text === 'string') assert.ok(shape.text.trim());
        else for (const language of ['de','en','fr']) assert.ok(shape.text[language].trim());
      }
    }
  }
  for (const sceneId of Object.values(config.entries)) assert.ok(config.scenes[sceneId], sceneId);
});

test('cosmic history uses six illustrated, fully localized stages with retained time markers and shared planets', () => {
  const scene = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['cosmic-history'];
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.equal(scene.templateId,'knowledgeCosmicHistoryTemplate');
  assert.equal(scene.viewBox,'0 0 360 1270');
  assert.deepEqual(Array.from(scene.stages, stage => stage.id),['hot','gas','stars','galaxies','solar-system','today']);
  assert.ok(html.includes('id="knowledgeHistoryStageTemplate"'));
  for (const stage of scene.stages) {
    assert.ok(html.includes('id="' + stage.symbol + '"'));
    for (const language of ['de','en','fr']) {
      assert.ok(stage.title[language].trim());
      assert.equal(stage.time[language].length,2);
      assert.ok(stage.time[language][0].trim());
    }
  }
  assert.ok(scene.stages[0].time.en[1].includes('minutes'));
  assert.ok(scene.stages[1].time.en[0].includes('380,000'));
  assert.ok(scene.stages[4].time.en[0].includes('4.6'));
  for (const body of ['mercury','earth','mars','jupiter']) {
    assert.ok(html.includes('data-history-body="' + body + '"'));
  }
  assert.ok((scene.stages.length - 1) * scene.stageStep + 196 < 1270,'All illustrations remain inside the viewBox');
});

test('quantitative comparisons preserve their stated scales and localized compass directions', () => {
  const scenes = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes;
  const [earth, jupiter] = scenes['jupiter-size'].shapes.filter(shape => shape.body);
  assert.equal(earth.body, 'earth');
  assert.equal(jupiter.body, 'jupiter');
  assert.equal(jupiter.radius / earth.radius, 11);
  const times = scenes['venus-spin'].shapes.filter(shape => shape.tag === 'rect');
  assert.equal(times[0].attrs.width / times[1].attrs.width, 243 / 225);
  assert.deepEqual(Array.from(times, bar => bar.attrs.width), [243,225,117]);
  assert.equal(Math.round(1 / (1 / 243 + 1 / 225)), 117);
  const density = scenes['saturn-density'].shapes.filter(shape => shape.tag === 'rect');
  assert.ok(Math.abs(density[0].attrs.width / density[1].attrs.width - 687 / 1000) < 1e-10);
  const temperatures = scenes['venus-heat'].shapes.filter(shape => shape.tag === 'rect');
  assert.equal(temperatures[0].attrs.width, 430 * 0.6);
  assert.equal(temperatures[1].attrs.width, 467 * 0.6);
  const directions = scenes.compass.shapes.filter(shape => shape.tag === 'text');
  assert.equal(directions.find(shape => shape.attrs.x === 252).text.de, 'O');
  assert.equal(directions.find(shape => shape.attrs.x === 108).text.fr, 'O');
});

test('all knowledge entries offer two or three distinct, existing and localized related targets', () => {
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  for (const entry of entries) {
    assert.ok(entry.related.length >= 2 && entry.related.length <= 3, entry.id);
    assert.equal(new Set(entry.related).size, entry.related.length, entry.id);
    for (const id of entry.related) {
      assert.notEqual(id, entry.id);
      assert.ok(byId.has(id), entry.id + ' -> ' + id);
      for (const language of ['de','en','fr']) assert.ok(byId.get(id).texts[language].title.trim());
    }
  }
});

test('eight cosmology entries explain their assumptions, sources and quantities in every language', () => {
  const cosmology = entries.filter(entry => entry.kind === 'cosmology');
  assert.deepEqual(Array.from(cosmology, entry => entry.id).sort(),
    ['cosmic-history','cosmological-redshift','dark-energy','dark-matter','gravitational-lensing','hubble-constant','hubble-tension','universe-age']);
  for (const entry of cosmology) {
    assert.equal(entry.reviewedOn,entry.review.science);
    assert.ok(entry.sources.length >= 2);
    for (const language of ['de','en','fr']) {
      assert.ok(entry.texts[language].note.length > 60);
      assert.ok(realm.window.PLANETENUHR_TRANSLATIONS[language].knowledge_kind_cosmology);
    }
  }
  const scenes = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes;
  assert.equal(scenes['cosmic-history'].portrait,true);
  const early = scenes['hubble-constant'].shapes.filter(shape => shape.tag === 'circle' && shape.attrs.cy === 54);
  const late = scenes['hubble-constant'].shapes.filter(shape => shape.tag === 'circle' && shape.attrs.cy === 110);
  for (let index = 1; index < early.length; index += 1) {
    assert.equal(late[index].attrs.cx - 45,2 * (early[index].attrs.cx - 45));
  }
  const estimates = scenes['hubble-tension'].shapes.filter(shape => shape.tag === 'circle');
  assert.deepEqual(Array.from(estimates, shape => 60 + (shape.attrs.cx - 180) / 7.5),[67.4,73.04]);
  const bars = scenes['hubble-tension'].shapes.filter(shape => shape.tag === 'path' && shape.attrs.d.includes('v 10'));
  assert.equal(bars.length, 2);
  for (const [index, uncertainty] of [0.5, 1.04].entries()) {
    const [,left,, ,right] = bars[index].attrs.d.split(' ').map(Number);
    assert.ok(Math.abs((right - left) / 15 - uncertainty) < 1e-8);
    assert.ok(Math.abs((right + left) / 2 - estimates[index].attrs.cx) < 1e-8);
  }
});

test('life entries remain interconnected while also linking to the wider knowledge collection', () => {
  const life = entries.filter(entry => entry.kind === 'life');
  const ids = new Set(life.map(entry => entry.id));
  assert.deepEqual([...ids].sort(), ['dark-forest','drake-equation','fermi-paradox','radio-reach','seti-search','wow-signal']);
  for (const entry of life) {
    assert.equal(entry.reviewedOn, entry.review.science);
    assert.equal(entry.review.reviewIntervalMonths, 12);
    assert.ok(entry.sources.length >= 2);
    for (const language of ['de','en','fr']) {
      assert.equal(entry.review.language[language], entry.reviewedOn);
    }
    assert.ok(entry.related.length >= 2);
    assert.equal(new Set(entry.related).size, entry.related.length);
    for (const language of ['de','en','fr']) assert.ok(entry.texts[language].note.length > 60);
    const reached = new Set([entry.id]);
    const queue = [entry];
    while (queue.length) {
      for (const id of queue.shift().related) {
        if (!ids.has(id)) continue;
        if (reached.has(id)) continue;
        reached.add(id);
        queue.push(life.find(item => item.id === id));
      }
    }
    assert.equal(reached.size, 6, entry.id + ': every topic reachable');
  }
  const drake = life.find(entry => entry.id === 'drake-equation');
  for (const language of ['de','en','fr']) {
    assert.equal(drake.texts[language].facts.length, 7);
    assert.ok(drake.texts[language].closing.includes('20'));
  }
  const bars = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['wow-signal'].shapes.filter(shape => shape.tag === 'rect');
  assert.deepEqual(Array.from(bars, bar => bar.attrs.height / 2.5), [6,14,26,30,19,5]);
  for (const bar of bars) assert.equal(bar.attrs.y + bar.attrs.height, 120);
  const radioCircles = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['radio-reach'].shapes.filter(shape => shape.tag === 'circle');
  const galaxy = radioCircles.find(shape => shape.attrs.r === 65);
  const signal = radioCircles.find(shape => shape.attrs.r < 1);
  assert.equal(signal.attrs.r / galaxy.attrs.r, 100 / 50000);
});

test('gravity examples separate mass, force and scale reading with explicit planetary references', () => {
  const law = entries.find(entry => entry.id === 'gravitational-constant');
  const comparison = entries.find(entry => entry.id === 'weight-on-worlds');
  assert.equal(law.constantValueSI,6.67430e-11);
  assert.equal(comparison.comparison.massKg,70);
  assert.equal(comparison.comparison.earthReferenceMps2,9.82);
  assert.deepEqual(Array.from(comparison.comparison.bodies,body => body.key),['earth','moon','mars','jupiter','sun']);
  const scene = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['weight-on-worlds'];
  assert.equal(scene.portrait,true);
  const scaleValues = scene.shapes.filter(shape => shape.tag === 'text' && shape.attrs.fill === '#7dc9ff');
  const forceValues = scene.shapes.filter(shape => shape.tag === 'text' && shape.attrs.x === 300 && shape.attrs.y > 60);
  assert.equal(scaleValues.length,5);
  assert.equal(forceValues.length,5);
  for (const language of ['de','en','fr']) {
    assert.ok(realm.window.PLANETENUHR_TRANSLATIONS[language].knowledge_kind_physics);
    assert.ok(comparison.texts[language].note.includes('1 bar') || comparison.texts[language].note.includes('1-bar'));
    assert.ok(comparison.texts[language].note.toLowerCase().includes('photosph'));
    comparison.comparison.bodies.forEach((body,index) => {
      assert.ok(Number.isFinite(body.gravityMps2) && body.gravityMps2 > 0);
      const force = comparison.comparison.massKg * body.gravityMps2;
      const reading = force / comparison.comparison.earthReferenceMps2;
      const expectedScale = new Intl.NumberFormat(language,{minimumFractionDigits:1,maximumFractionDigits:1}).format(reading) + ' kg';
      const expectedForce = new Intl.NumberFormat(language,{maximumFractionDigits:0}).format(force) + ' N';
      const actualForce = forceValues[index].text;
      let actual = actualForce;
      if (typeof actualForce !== 'string') actual = actualForce[language];
      assert.equal(scaleValues[index].text[language].replace(/[\u00a0\u202f]/g,' '),expectedScale.replace(/[\u00a0\u202f]/g,' '));
      assert.equal(actual.replace(/[\u00a0\u202f]/g,' '),expectedForce.replace(/[\u00a0\u202f]/g,' '));
    });
  }
});

/** Checks mnemonic letters in every interface language. No parameters. @returns {void} */
function checkMnemonicDiagrams() {
  const config = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG;
  for (const entry of entries) {
    if (entry.kind !== 'mnemonic') continue;
    assert.equal(entry.review.reviewIntervalMonths, 60);
    if (!entry.id.startsWith('planet-order-')) continue;
    const scene = config.scenes[config.entries[entry.id]];
    const letters = scene.shapes.filter(shape => shape.tag === 'text').map(shape => shape.text);
    assert.equal(letters.join(''), entry.original.text.split(' ').map(word => word[0].toUpperCase()).join(''));
  }
}
test('Planet diagrams follow the original mnemonic in all languages', checkMnemonicDiagrams);

/** Compares printed star positions and connections with the app catalogue. No parameters. @returns {void} */
function checkStarCharts() {
  const context = vm.createContext({window:{}});
  vm.runInContext(fs.readFileSync(path.join(root, 'js/data/phenomena-config.js'), 'utf8'), context);
  const scenes = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes;
  for (const [key,name,scale,dx,dy] of [
    ['sirius','Canis Major',1.52,94,12],
    ['regulus','Leo',2.85,24,-57],
    ['betelgeuse','Orion',2.25,-8,-69]
  ]) {
    const chart = context.window.PLANETENUHR_PHENOMENA.constellations.find(item => item.name === name);
    const shapes = scenes[key].shapes;
    const points = new Map();
    for (const [index,[x,y]] of chart.stars.entries()) {
      if (key === 'betelgeuse' && ![0,1,2,3,10,11,12,13].includes(index)) continue;
      const cx = Math.round(x * scale + dx);
      const cy = Math.round(y * scale + dy);
      assert.ok(shapes.some(({attrs}) => attrs.cx === cx && attrs.cy === cy), name + ' star ' + index);
      points.set(index,[cx,cy]);
    }
    for (const [a,b] of chart.lines) {
      if (!points.has(a) || !points.has(b)) continue;
      const [x1,y1] = points.get(a);
      const [x2,y2] = points.get(b);
      assert.ok(shapes.some(({attrs}) => attrs.x1 === x1 && attrs.y1 === y1 &&
        attrs.x2 === x2 && attrs.y2 === y2), name + ' connection ' + a + '-' + b);
    }
  }
}
test('Three star charts preserve catalogue positions and connections', checkStarCharts);

/** Checks solar-system diagrams against their physical examples. No parameters. @returns {void} */
function checkSolarSystemDiagrams() {
  const scenes = realm.window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes;
  const gap = scenes['kirkwood-gaps'].shapes;
  const bins = gap.filter(shape => shape.tag === 'rect' && shape.attrs.fill === '#ffd36a');
  assert.equal(bins.length, 2);
  const centre = (bins[0].attrs.x + bins[1].attrs.x + bins[1].attrs.width) / 2;
  assert.equal(gap.find(shape => shape.tag === 'text').attrs.x, centre);
  for (const shape of gap) {
    if (shape.tag === 'rect' && shape.attrs.fill === '#7dc9ff') {
      for (const bin of bins) assert.ok(bin.attrs.height < shape.attrs.height);
    }
  }
  const seasons = scenes['earth-seasons'].shapes;
  for (const [index,declination] of [-23.4,23.4].entries()) {
    const altitude = Math.round(90 - Math.abs(51 - declination));
    for (const lang of ['de','en','fr']) assert.ok(seasons[index].text[lang].endsWith(altitude + '°'));
  }
  const discs = scenes['moon-apparent-size'].shapes.filter(shape => shape.body === 'moon' && shape.radius > 10);
  assert.equal(discs.length, 2);
  assert.equal(Math.round(100 * (discs[0].radius / discs[1].radius - 1)), 14);
}
test('Resonance marker, solstice altitudes and apparent lunar diameters match the examples', checkSolarSystemDiagrams);
