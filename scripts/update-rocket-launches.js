const {readFile, writeFile, rename} = require('node:fs/promises');

const endpoint = 'https://ll.thespacedevs.com/2.3.0/launches/upcoming/';
const day = 86_400_000;
const finished = new Set(['Success', 'Failure', 'Partial Failure', 'In Flight']);
const precise = new Set(['Second', 'Minute']);

/** Resolves a valid source UTC timestamp to milliseconds, or NaN if absent.
 * @param {unknown} value Source timestamp. @returns {number} Parsed milliseconds.
 */
function instant(value) {
  if (typeof value !== 'string' || !value.endsWith('Z')) return NaN;
  return Date.parse(value);
}

/** Normalizes launches to the proposed seven-day JSON contract.
 * @param {object[]} records Launch Library 2 launch records.
 * @param {Date} now Snapshot time. @returns {object} Timestamped snapshot.
 */
function buildSnapshot(records, now) {
  const start = now.getTime();
  const end = start + 7 * day;
  const launches = new Map();
  for (const launch of records) {
    const planned = instant(launch.net);
    const status = launch.status?.abbrev;
    if (!launch.id || !launch.name || !status || !Number.isFinite(planned)) {
      throw new Error('A launch lacks an identifier, name, status, or valid UTC date.');
    }
    const windowStart = instant(launch.window_start);
    const windowEnd = instant(launch.window_end);
    const validWindow = windowStart < windowEnd && windowStart <= planned && planned <= windowEnd;
    const precision = launch.net_precision?.name || null;
    const windowIsOpen = validWindow && windowEnd >= start;
    const todayUncertain = !precise.has(precision) && planned >= Math.floor(start / day) * day;
    if (finished.has(status) || planned >= end || (planned < start && !windowIsOpen && !todayUncertain)) {
      continue;
    }
    const pad = launch.pad;
    const latitude = pad?.latitude;
    const longitude = pad?.longitude;
    let position = null;
    if (latitude != null && longitude != null && String(latitude).trim() && String(longitude).trim() &&
        Math.abs(Number(latitude)) <= 90 && Math.abs(Number(longitude)) <= 180) {
      position = {latitude:Number(latitude), longitude:Number(longitude)};
    }
    let window = null;
    if (validWindow) window = {start:new Date(windowStart).toISOString(), end:new Date(windowEnd).toISOString()};
    let countdownAt = null;
    if (status === 'Go' && precise.has(precision) && planned >= start) countdownAt = new Date(planned).toISOString();
    launches.set(launch.id, {
      id:launch.id, name:launch.mission?.name || launch.name,
      vehicle:launch.rocket?.configuration?.full_name || null,
      status, precision, net:new Date(planned).toISOString(), countdownAt, window,
      site:{id:pad?.location?.id || null, name:pad?.location?.name || null, pad:pad?.name || null, position}
    });
  }
  return {
    schemaVersion:1, source:'Launch Library 2 · The Space Devs',
    sourceUrl:'https://thespacedevs.com/llapi', fetchedAt:now.toISOString(),
    until:new Date(end).toISOString(),
    launches:[...launches.values()].sort((a,b) => a.net.localeCompare(b.net))
  };
}

/** Retrieves each page of the bounded calendar, failing before any file write.
 * @param {Date} now Snapshot time. @param {Function} fetchPage Fetch-compatible client.
 * @returns {Promise<object[]>} All records for the requested interval.
 */
async function loadLaunches(now, fetchPage) {
  const url = new URL(endpoint);
  url.searchParams.set('net__gte',new Date(now.getTime() - day).toISOString());
  url.searchParams.set('net__lt',new Date(now.getTime() + 7 * day).toISOString());
  url.searchParams.set('ordering','net');
  url.searchParams.set('limit','50');
  const records = [];
  const visited = new Set();
  let next = url.href;
  while (next) {
    if (!next.startsWith(endpoint + '?') || visited.has(next)) throw new Error('Unexpected calendar pagination.');
    visited.add(next);
    const response = await fetchPage(next,{headers:{Accept:'application/json','User-Agent':'Planetenuhr (https://github.com/marsrakete/planetenuhr)'},signal:AbortSignal.timeout(20_000),redirect:'error'});
    if (!response.ok) throw new Error('Launch Library 2 returned HTTP ' + response.status);
    const page = await response.json();
    if (!Array.isArray(page.results) || !Number.isInteger(page.count) || page.count < 0 ||
        (page.next !== null && typeof page.next !== 'string')) {
      throw new Error('Invalid Launch Library 2 response.');
    }
    records.push(...page.results);
    if (!page.next && records.length !== page.count) throw new Error('Incomplete Launch Library 2 response.');
    next = page.next;
  }
  return records;
}

/** Updates a snapshot only after retrieval and validation have succeeded.
 * @param {string} output Destination filename. @param {object} [options] Time and test fetch overrides.
 * @returns {Promise<object>} The written snapshot.
 */
async function refresh(output,{now = new Date(),fetchPage = fetch,fixture} = {}) {
  let records;
  if (fixture) {
    records = JSON.parse(await readFile(fixture,'utf8')).results;
  } else {
    records = await loadLaunches(now,fetchPage);
  }
  const snapshot = buildSnapshot(records,now);
  const pending = output + '.tmp-' + process.pid;
  await writeFile(pending,JSON.stringify(snapshot,null,2) + '\n','utf8');
  await rename(pending,output);
  return snapshot;
}

if (require.main === module) {
  const [output, fixture] = process.argv.slice(2);
  if (!output) {
    console.error('Usage: node scripts/update-rocket-launches.js /path/to/week.json [response-fixture.json]');
    process.exitCode = 1;
  } else {
    refresh(output,{fixture}).then(snapshot => {
      const launches = snapshot.launches;
      const mapped = launches.filter(launch => launch.site.position).length;
      const count = launches.filter(launch => launch.countdownAt).length;
      console.log(`Launch Library 2 · ${snapshot.fetchedAt} · ${launches.length} launches · ${mapped} mappable · ${count} confirmed countdowns`);
    }).catch(error => {
      console.error(error.message);
      process.exitCode = 1;
    });
  }
}

module.exports = {buildSnapshot,refresh};
