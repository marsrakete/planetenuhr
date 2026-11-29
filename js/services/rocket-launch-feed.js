(function (root) {
  'use strict';

  const precise = new Set(['Minute', 'Second']);
  const day = 86_400_000;

  /** Checks a UTC timestamp from the normalized feed.
   * @param {unknown} value Proposed UTC time. @returns {boolean} Whether it is valid.
   */
  function validTime(value) {
    return typeof value === 'string' && value.endsWith('Z') && Number.isFinite(Date.parse(value));
  }

  /** Checks numeric map coordinates within geographic bounds.
   * @param {unknown} position Site position. @returns {boolean} Whether it is valid or absent.
   */
  function validPosition(position) {
    return position === null || (Number.isFinite(position?.latitude) && Math.abs(position.latitude) <= 90 &&
      Number.isFinite(position?.longitude) && Math.abs(position.longitude) <= 180);
  }

  /** Validates a complete, previously normalized snapshot.
   * @param {object} value Feed data. @returns {object} Validated feed.
   */
  function validate(value) {
    if (value?.schemaVersion !== 1 || !validTime(value.fetchedAt) || !validTime(value.until) ||
        Date.parse(value.until) <= Date.parse(value.fetchedAt) || !Array.isArray(value.launches)) {
      throw new Error('Invalid rocket launch snapshot.');
    }
    for (const launch of value.launches) {
      if (!launch || typeof launch.id !== 'string' || typeof launch.name !== 'string' ||
          !validTime(launch.net) || !launch.site ||
          (launch.countdownAt !== null && !validTime(launch.countdownAt)) ||
          (launch.window !== null && (!validTime(launch.window?.start) || !validTime(launch.window?.end)))) {
        throw new Error('Invalid launch in snapshot.');
      }
      if (!validPosition(launch.site.position)) {
        throw new Error('Invalid launch site position.');
      }
      if (launch.firstStages !== undefined) {
        if (!Array.isArray(launch.firstStages)) throw new Error('Invalid first stages in snapshot.');
        for (const stage of launch.firstStages) {
          if (!stage || (stage.flightNumber !== null && (!Number.isInteger(stage.flightNumber) || stage.flightNumber < 1)) ||
              (stage.attempt !== null && typeof stage.attempt !== 'boolean') ||
              [stage.serial,stage.method,stage.site].some(value => value !== null && typeof value !== 'string') ||
              !validPosition(stage.position) || (stage.position !== null && (stage.attempt !== true || !stage.site))) {
            throw new Error('Invalid first stage in snapshot.');
          }
        }
      }
    }
    return value;
  }

  /** Retrieves the same-origin, daily cached feed and validates it.
   * @param {string} url Relative dashboard feed URL. @param {Function} fetchPage Fetch adapter.
   * @returns {Promise<object>} Validated snapshot.
   */
  async function load(url, fetchPage) {
    const response = await fetchPage(url,{mode:'same-origin', cache:'no-cache', signal:AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error('Rocket launch feed HTTP ' + response.status);
    return validate(await response.json());
  }

  /** Determines which cached launches can still be presented as upcoming.
   * @param {object} snapshot Validated weekly feed. @param {number} now Current UTC milliseconds.
   * @returns {object[]} Remaining launches in chronological order.
   */
  function upcoming(snapshot, now) {
    if (!snapshot || now >= Date.parse(snapshot.until)) return [];
    return snapshot.launches.filter(launch => {
      const planned = Date.parse(launch.net);
      if (planned >= now || Date.parse(launch.window?.end) >= now) return true;
      return !precise.has(launch.precision) && Math.floor(planned / day) === Math.floor(now / day);
    });
  }

  const api = {validate,load,upcoming};
  if (typeof module === 'object') {
    module.exports = api;
  } else {
    root.PLANETENUHR_ROCKET_LAUNCH_FEED = api;
  }
})(globalThis);
