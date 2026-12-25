const {test} = require('node:test');
const assert = require('node:assert/strict');
const {sources, check} = require('./check-knowledge-sources.cjs');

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
