const {test} = require('node:test');
const assert = require('node:assert/strict');
const {sources, check, reviewReport} = require('./check-knowledge-sources.cjs');

/** Creates a fully reviewed sample card.
 * @param {string} date Review date. @param {number} months Review interval.
 * @returns {object} Sample card.
 */
function card(date, months) {
  return {id:'sample-' + date, reviewedOn:date, texts:{de:{title:'Beispiel'}},
    review:{science:date, graphics:date, sources:date, reviewIntervalMonths:months,
      language:{de:date, en:date, fr:date}}};
}

/** Exercises month ends, Berlin midnight and inclusive boundaries. No parameters. @returns {void} */
function deadlines() {
  const now = new Date('2024-02-28T23:15:00Z');
  const report = reviewReport([card('2023-08-31', 6), card('2023-02-28', 12),
    card('2021-03-31', 36), card('2019-04-01', 60)], now).join('\n');
  assert.match(report, /Fällig oder überfällig \(2\)/);
  assert.match(report, /2024-02-28 · Beispiel.*\n- 2024-02-29 · Beispiel/);
  assert.match(report, /2024-03-31 \(1\)\n- 2024-03-31 · Beispiel/);
  assert.doesNotMatch(report, /2019-04-01/);
  assert.ok(reviewReport([card('2024-02-29', 12)], new Date('2025-02-28T12:00Z'))
    .includes('- 2025-02-28 · Beispiel (sample-2024-02-29)'));
}

/** Rejects impossible or incomplete reviews. No parameters. @returns {void} */
function invalidReviews() {
  const now = new Date('2026-12-26T12:00Z');
  for (const date of ['2026-02-31', '2025-02-29', '2026-12-27', '2026-2-01', '']) {
    assert.throws(() => reviewReport([card(date, 12)], now), /Ungültiges Prüfdatum/);
  }
  for (const months of [0, -6, 1.5, '12', 24, undefined]) {
    assert.throws(() => reviewReport([card('2026-12-25', months)], now), /Prüfintervall/);
  }
  const incomplete = card('2026-12-25', 12);
  delete incomplete.review.language.fr;
  assert.throws(() => reviewReport([incomplete], now), /Teilprüfdatum/);
}
test('Monthly review checklist respects month ends and the Berlin date', deadlines);
test('Invalid knowledge review dates and intervals are rejected', invalidReviews);

/** Verifies coverage and deduplication. No parameters. @returns {void} */
function coverage() {
  const links = sources();
  const ids = new Set();
  for (const group of links.values()) {
    for (const id of group) ids.add(id);
  }
  assert.ok(ids.has('moon-craters'));
  assert.ok(ids.has('moon-helium3'));
  assert.ok(ids.has('gravitational-constant'));
  assert.ok(links.get('https://science.nasa.gov/moon/viewing-tips/').size >= 2);
}

/** Checks diagnostics without external requests. @param {import('node:test').TestContext} t Test context. @returns {Promise<void>} */
async function diagnostics(t) {
  const url = 'https://example.org/paper.pdf';
  const mock = t.mock.method(globalThis, 'fetch');
  for (const [status,type,body,expected] of [
    [200,'application/pdf','%PDF-',''],
    [200,'text/html','<title>Materials</title>','HTML statt PDF'],
    [200,'text/html','<title>Checking your browser</title>','Zugriffsschutz'],
    [404,'text/html','','HTTP 404'],
    [403,'text/html','','HTTP 403']
  ]) {
    /** Supplies a fresh response. No parameters. @returns {Response} Simulated web response. */
    function response() {
      return new Response(body, {status, headers:{'content-type':type}});
    }
    mock.mock.mockImplementation(response);
    assert.equal(await check(url), expected);
  }
}
test('Knowledge links include lunar and shared sources', coverage);
test('Knowledge link diagnostics distinguish missing and restricted documents', diagnostics);
