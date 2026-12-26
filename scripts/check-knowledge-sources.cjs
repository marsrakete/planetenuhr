'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

/** Loads all cards including lunar additions. No parameters. @returns {object[]} Knowledge entries. */
function loadEntries() {
  const realm = vm.createContext({window:{}});
  for (const file of ['data/mnemonics-config', 'data/sky-knowledge-graphics-config',
    'data/lunar-knowledge-config', 'data/lunar-knowledge-texts', 'shared/lunar-knowledge']) {
    const source = fs.readFileSync(path.join(__dirname, '../js', file + '.js'), 'utf8');
    vm.runInContext(source, realm);
  }
  return realm.window.PLANETENUHR_MNEMONICS.entries;
}

/** Collects HTTPS references. @param {object[]} entries Cards. @returns {Map<string, Set<string>>} URLs and card IDs. */
function sources(entries = loadEntries()) {
  const links = new Map();
  for (const entry of entries) {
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

const reviewIntervals = [6, 12, 36, 60];
const lookaheadDays = 31;

/** Validates review metadata and adds calendar months, clamping to month end.
 * @param {object} entry Card with editorial review.
 * @param {string} today Berlin calendar date in ISO format.
 * @returns {string} Next review date in ISO format.
 */
function nextReview(entry, today) {
  const {id, reviewedOn, review} = entry;
  const date = new Date(reviewedOn + 'T00:00:00Z');
  if (typeof reviewedOn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(reviewedOn) ||
      !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== reviewedOn ||
      reviewedOn > today) {
    throw new Error(id + ' · Ungültiges Prüfdatum ' + reviewedOn);
  }
  for (const value of [review?.science, review?.graphics, review?.sources,
    review?.language?.de, review?.language?.en, review?.language?.fr]) {
    if (value !== reviewedOn) throw new Error(id + ' · Abweichendes oder fehlendes Teilprüfdatum');
  }
  const months = review.reviewIntervalMonths;
  if (!reviewIntervals.includes(months)) throw new Error(id + ' · Ungültiges Prüfintervall ' + months);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + months + 1, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return date.toISOString().slice(0, 10);
}

/** Builds the monthly editorial checklist without making network requests.
 * @param {object[]} entries Knowledge cards.
 * @param {Date} now Reference instant.
 * @returns {string[]} Markdown lines sorted by due date.
 */
function reviewReport(entries, now = new Date()) {
  const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin'}).format(now);
  const end = new Date(today + 'T00:00:00Z');
  end.setUTCDate(end.getUTCDate() + lookaheadDays);
  const cutoff = end.toISOString().slice(0, 10);
  const due = [];
  const soon = [];
  for (const entry of entries) {
    const deadline = nextReview(entry, today);
    if (deadline > cutoff) continue;
    const line = '- ' + deadline + ' · ' + entry.texts.de.title + ' (' + entry.id + ')';
    if (deadline <= today) due.push(line);
    else soon.push(line);
  }
  return ['### Redaktionelle Prüfung am ' + today, '',
    'Fällig oder überfällig (' + due.length + ')', ...due.sort(), '',
    'Demnächst fällig bis einschließlich ' + cutoff + ' (' + soon.length + ')', ...soon.sort(), ''];
}

/** Checks URLs with bounded concurrency, then retries failures. No parameters. @returns {Promise<void>} */
async function main() {
  const entries = loadEntries();
  const reviews = reviewReport(entries);
  const links = sources(entries);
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
  lines.push('', ...reviews);
  const report = lines.join('\n') + '\n';
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

if (require.main === module) main();
module.exports = {sources, check, reviewReport};
