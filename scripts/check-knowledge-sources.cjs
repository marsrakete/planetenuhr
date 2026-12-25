'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

/** Loads all cards including lunar additions. No parameters. @returns {Map<string, Set<string>>} URLs and card IDs. */
function sources() {
  const realm = vm.createContext({window:{}});
  for (const file of ['data/mnemonics-config', 'data/sky-knowledge-graphics-config',
    'data/lunar-knowledge-config', 'data/lunar-knowledge-texts', 'shared/lunar-knowledge']) {
    const source = fs.readFileSync(path.join(__dirname, '../js', file + '.js'), 'utf8');
    vm.runInContext(source, realm);
  }
  const links = new Map();
  for (const entry of realm.window.PLANETENUHR_MNEMONICS.entries) {
    for (const source of entry.sources) {
      const url = new URL(source.url);
      if (url.protocol !== 'https:') throw new Error(entry.id + ' requires HTTPS');
      url.hash = '';
      if (!links.has(url.href)) links.set(url.href, new Set());
      links.get(url.href).add(entry.id);
    }
  }
  if (!links.size) throw new Error('Keine Quellen gefunden');
  return links;
}

/** Checks availability without downloading entire PDFs.
 * @param {string} url Source URL. @returns {Promise<string>} Empty on success, otherwise diagnostic.
 */
async function check(url) {
  try {
    const response = await fetch(url, {signal:AbortSignal.timeout(15000)});
    try {
      if (!response.ok) return 'HTTP ' + response.status;
      const type = response.headers.get('content-type') || '';
      if (type.includes('text/html')) {
        const html = await response.text();
        if (/<title[^>]*>\s*(Just a moment|Checking your browser|Access denied|Captcha)/i.test(html)) {
          return 'Zugriffsschutz';
        }
        if (/\.pdf$/i.test(new URL(url).pathname)) return 'HTML statt PDF';
      }
      return '';
    } finally {
      if (!response.bodyUsed) await response.body?.cancel();
    }
  } catch (error) {
    return error.cause?.code || error.name;
  }
}

/** Checks URLs with bounded concurrency, then retries failures. No parameters. @returns {Promise<void>} */
async function main() {
  const links = sources();
  let pending = [...links.keys()];
  const issues = new Map();
  /** Processes a queue shared by four workers. No parameters. @returns {Promise<void>} */
  async function worker() {
    while (pending.length) {
      const url = pending.shift();
      const result = await check(url);
      if (result) issues.set(url, result);
      else issues.delete(url);
    }
  }
  await Promise.all(Array.from({length:4}, worker));
  if (issues.size) {
    await require('node:timers/promises').setTimeout(3000);
    pending = [...issues.keys()];
    await Promise.all([worker(), worker()]);
  }
  const lines = ['## Himmelswissen', links.size + ' Quellen geprüft, ' + issues.size + ' auffällig.', ''];
  for (const [url, result] of issues) {
    let level = 'Hinweis';
    if (['HTTP 404', 'HTTP 410', 'HTML statt PDF'].includes(result)) {
      level = 'Fehler';
      process.exitCode = 1;
    }
    lines.push('- **' + level + '** ' + result + ' · ' + [...links.get(url)].join(', ') + ' · <' + url + '>');
  }
  const report = lines.join('\n') + '\n';
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

if (require.main === module) main();
module.exports = {sources, check};
