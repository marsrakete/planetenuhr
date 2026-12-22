const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');

const root = path.join(__dirname,'..');
const realm = vm.createContext({window:{},Date,Math,Number,Intl});
for (const file of ['js/data/translations.js','js/data/planetary-dances-config.js',
  'js/cards/planetary-dances.js','js/data/card-help-config.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),realm,{filename:file});
}

test('planet-pair selector and help formulas are complete in every dashboard language', () => {
  const config = realm.window.PLANETENUHR_PLANETARY_DANCES;
  const interval = new RegExp('\\b' + config.orbitTraceIntervalDays + '\\b');
  assert.equal(config.stepDays,2);
  assert.equal(config.orbitTraceIntervalDays,15);
  assert.equal(config.recentOrbitTraceCount,200);
  assert.equal(config.maximumOrbitTraces,600);
  assert.equal(config.endYear,2500);
  assert.equal(config.relativeTrailSynodicPeriods,16);
  assert.equal(config.relativeTrailGiantSynodicPeriods,32);
  assert.equal(config.pairs.length,5);
  for (const pair of config.pairs) {
    assert.ok(!Object.hasOwn(pair,'durationDays'));
    assert.ok(pair.a && pair.b);
  }
  for (const language of ['en','de','fr']) {
    const translations = realm.window.PLANETENUHR_TRANSLATIONS[language];
    assert.ok(translations.title_planetary_dances);
    assert.ok(translations.dance_play);
    assert.ok(translations.dance_pause);
    assert.match(translations.dance_trace_interval,interval);
    assert.match(translations.dance_note,/16/);
    assert.match(translations.dance_note,/32/);
    assert.doesNotMatch(translations.dance_note,/faint guide|blasse Linie|guide pâle/i);
    for (const pair of config.pairs) {
      assert.ok(translations['planet_' + pair.a]);
      assert.ok(translations['planet_' + pair.b]);
    }
    const help = realm.window.PLANETENUHR_CARD_HELP[language].cards.planetary_dances;
    assert.ok(help.intro.join(' ').includes('2500'));
    assert.equal(help.formulas.length,5);
    assert.ok(help.formulas[3].expr.includes('r<sub>B</sub>'));
    assert.ok(help.formulas[4].note.includes('600'));
    assert.match(help.formulas[4].expr,interval);
    assert.match(help.formulas[4].note,interval);
    assert.match(help.details.join(' '),interval);
    assert.ok(help.links.some(link => link.url.includes('ssd.jpl.nasa.gov')));
  }
});

test('card controller safely tolerates a page without the card controls', () => {
  const controller = realm.window.PLANETENUHR_PLANETARY_DANCES_CARD.create({
    document:{querySelector:() => null}
  });
  assert.equal(typeof controller.render,'function');
  assert.doesNotThrow(() => controller.render({date:new Date('2026-01-01T00:00:00Z')}));
});

test('relative trail is rebuilt through the exact active sample position', () => {
  const source = fs.readFileSync(path.join(root,'js/cards/planetary-dances.js'),'utf8');
  assert.match(source,/setAttribute\('d', buildRelativeTrail\(sampleIndex\)\)/);
  assert.match(source,/function buildRelativeTrail\(sampleIndex\)/);
  assert.match(source,/sampleIndex - relativeTrailWindowSamples/);
  assert.match(source,/x\.toFixed\(2\).*y\.toFixed\(2\)/s);
  assert.doesNotMatch(source,/strokeDashoffset/);
  assert.match(source,/updateOrbitTraceLines\(sampleIndex\)/);
  assert.match(source,/getTraceSampleIndices\(currentTraceDay, traceIntervalDays/);
});
