const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const realm = {window:{}};
for (const file of ['js/data/celestial-bodies-config.js','js/shared/celestial-bodies.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'), realm);
}
const visuals = realm.window.PLANETENUHR_BODY_VISUALS;

test('shared body registry provides all eight planets, the Moon, Pluto and Arrokoth, rejecting unknown keys', () => {
  assert.deepEqual(Object.keys(realm.window.PLANETENUHR_BODY_CONFIG), ['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune','moon','moonFarSide','pluto','arrokoth']);
  assert.throws(() => visuals.create('unknown-body'), /Unknown body/);
});

test('all registered SVG templates live in the shared local HTML file', () => {
  const root = path.join(__dirname,'..');
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  const templates = fs.readFileSync(path.join(root,'templates/celestial-bodies.html'),'utf8');
  const expected = [...new Set(Object.values(realm.window.PLANETENUHR_BODY_CONFIG).map(body => body.template))];
  const defined = [...templates.matchAll(/<template id="([^"]+)">/g)].map(match => match[1]);
  assert.equal(expected.length, Object.keys(realm.window.PLANETENUHR_BODY_CONFIG).length);
  for (const [key, body] of Object.entries(realm.window.PLANETENUHR_BODY_CONFIG)) {
    assert.equal(body.template, key + 'GlobeTemplate');
    const template = templates.split('<template id="' + body.template + '">')[1].split('</template>')[0];
    assert.equal(template.match(/data-body-disc/g).length, 1, key);
    if (key === 'saturn' || key === 'uranus') {
      const layers = template.split('class="body-ring"');
      assert.equal(layers.length, 3);
      assert.match(layers[1], /data-body-disc/);
    }
    if (key === 'moon') {
      assert.match(template, /data-moon-surface[\s\S]*data-mare="Imbrium"[\s\S]*data-moon-shadow/);
    }
    if (key === 'moonFarSide') {
      assert.match(template,/data-moon-surface/);
      assert.match(template,/data-mare="Moscoviense"/);
      assert.match(template,/data-feature="Tsiolkovskiy"/);
      assert.match(template,/data-feature="South Pole-Aitken"/);
      assert.ok((template.match(/data-crater=/g)||[]).length>=400);
    }
  }
  assert.deepEqual(defined.sort(),expected.sort());
  for (const id of expected) assert.ok(!html.includes('id="' + id + '"'),id);
  assert.match(html, /data-template-url="templates\/celestial-bodies\.html\?v=/);
});

test('shared lunar geometry preserves full/new and opposing quarter phases', () => {
  const first = visuals.illuminatedPath(.25);
  const last = visuals.illuminatedPath(.75);
  assert.match(first, /L 64 9 Z$/);
  assert.match(last, /L 64 9 Z$/);
  assert.notEqual(first,last);
  assert.notEqual(visuals.illuminatedPath(0),visuals.illuminatedPath(.5));
  assert.equal(visuals.illuminatedPath(0),visuals.illuminatedPath(1));
  assert.equal(visuals.illuminatedPath(-.25),last);
  for (const phase of [0,.1,.25,.49,.5,.51,.75,.9,1]) {
    assert.ok(!/NaN|Infinity/.test(visuals.illuminatedPath(phase)));
  }
});
