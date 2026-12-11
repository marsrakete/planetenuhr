window.PLANETENUHR_PLANETARY_DANCE_MODEL = (() => {
  'use strict';

  /** Samples the relative path of one planet as seen from another.
   * @param {string} firstKey Planet held at the origin.
   * @param {string} secondKey Planet whose relative position is plotted.
   * @param {Date} startDate Start instant of the animation.
   * @param {number} durationDays Simulated elapsed time, from 1 to 200000 days.
   * @param {number} stepDays Time between samples, from 0.25 to 31 days.
   * @param {Function} heliocentricPosition Existing orbital-position function (key, date).
   * @returns {object[]} Samples containing date, both heliocentric positions and their relative vector.
   */
  function samplePair(firstKey, secondKey, startDate, durationDays, stepDays, heliocentricPosition){
    if (typeof firstKey !== 'string' || typeof secondKey !== 'string' || firstKey === secondKey) return [];
    if (!(startDate instanceof Date) || !Number.isFinite(startDate.getTime())) return [];
    if (!Number.isFinite(durationDays) || durationDays < 1 || durationDays > 200000) return [];
    if (!Number.isFinite(stepDays) || stepDays < 0.25 || stepDays > 31) return [];
    if (typeof heliocentricPosition !== 'function') return [];

    const samples = [];
    const dayMilliseconds = 86400000;
    for (let elapsedDays = 0; elapsedDays < durationDays; elapsedDays += stepDays) {
      const date = new Date(startDate.getTime() + elapsedDays * dayMilliseconds);
      const first = heliocentricPosition(firstKey, date);
      const second = heliocentricPosition(secondKey, date);
      if (!isPosition(first) || !isPosition(second)) return [];
      samples.push({
        date,
        elapsedDays,
        first,
        second,
        relative:{x:second.x - first.x,y:second.y - first.y,z:(second.z || 0) - (first.z || 0)}
      });
    }

    const finalDate = new Date(startDate.getTime() + durationDays * dayMilliseconds);
    const finalFirst = heliocentricPosition(firstKey, finalDate);
    const finalSecond = heliocentricPosition(secondKey, finalDate);
    if (!isPosition(finalFirst) || !isPosition(finalSecond)) return [];
    samples.push({
      date:finalDate,
      elapsedDays:durationDays,
      first:finalFirst,
      second:finalSecond,
      relative:{x:finalSecond.x - finalFirst.x,y:finalSecond.y - finalFirst.y,z:(finalSecond.z || 0) - (finalFirst.z || 0)}
    });
    return samples;
  }

  /** Checks whether an orbital position contains finite planar coordinates.
   * @param {object|null} position Candidate position.
   * @returns {boolean} True when x and y are finite numbers.
   */
  function isPosition(position){
    if (!position) return false;
    return Number.isFinite(position.x) && Number.isFinite(position.y);
  }

  /** Selects historical orbit snapshots with a dense recent cadence and a bounded, thinned older history.
   * @param {number} currentDay Current elapsed animation day, rounded down to the regular trace cadence.
   * @param {number} intervalDays Day spacing for the newest retained traces.
   * @param {number} recentTraceCount Number of newest traces to retain at the regular cadence.
   * @param {number} maximumLines Maximum number of traces returned.
   * @param {number} sampleStepDays Day spacing between available orbital samples.
   * @returns {number[]} Sorted sample indices, capped at maximumLines, or an empty array for invalid input.
   */
  function getTraceSampleIndices(currentDay, intervalDays, recentTraceCount, maximumLines, sampleStepDays){
    if (!Number.isFinite(currentDay) || currentDay < 0) return [];
    if (!Number.isFinite(intervalDays) || intervalDays <= 0) return [];
    if (!Number.isInteger(recentTraceCount) || recentTraceCount < 1) return [];
    if (!Number.isInteger(maximumLines) || maximumLines < 1) return [];
    if (!Number.isFinite(sampleStepDays) || sampleStepDays <= 0) return [];

    const traceCount = Math.floor(currentDay / intervalDays);
    if (traceCount <= 0) return [];
    const recentCount = Math.min(traceCount, recentTraceCount, maximumLines);
    const indices = [];
    const recentStart = traceCount - recentCount;
    const olderCount = recentStart;
    const olderSlots = Math.min(olderCount, maximumLines - recentCount);

    if (olderSlots > 0) {
      for (let slot = 0; slot < olderSlots; slot += 1) {
        const progress = (slot + 1) / olderSlots;
        const traceNumber = Math.max(1, Math.floor(Math.pow(progress, 0.65) * olderCount));
        const day = traceNumber * intervalDays;
        const sampleIndex = Math.round(day / sampleStepDays);
        if (indices[indices.length - 1] !== sampleIndex) indices.push(sampleIndex);
      }
    }

    for (let traceNumber = recentStart + 1; traceNumber <= traceCount; traceNumber += 1) {
      const sampleIndex = Math.round(traceNumber * intervalDays / sampleStepDays);
      if (indices[indices.length - 1] !== sampleIndex) indices.push(sampleIndex);
    }
    return indices.slice(-maximumLines);
  }

  /** Estimates the synodic period of two planets from their semimajor axes and Kepler's third law.
   * @param {object} firstPlanet J2000 orbital elements for planet A, including semimajor axis.
   * @param {object} secondPlanet J2000 orbital elements for planet B, including semimajor axis.
   * @returns {number} Estimated synodic period in days, or 0 for invalid inputs.
   */
  function getSynodicPeriodDays(firstPlanet,secondPlanet){
    if (!isOrbitingPlanet(firstPlanet) || !isOrbitingPlanet(secondPlanet)) return 0;
    const firstPeriod = Math.sqrt(firstPlanet.a[0] ** 3) * 365.25;
    const secondPeriod = Math.sqrt(secondPlanet.a[0] ** 3) * 365.25;
    const frequencyDifference = Math.abs((1 / firstPeriod) - (1 / secondPeriod));
    if (frequencyDifference === 0) return Math.max(firstPeriod,secondPeriod);
    return 1 / frequencyDifference;
  }

  /** Calculates a timeline length from a start instant through the final full interval before a target year begins.
   * @param {Date} startDate Start instant of the animation.
   * @param {number} endYear Final calendar year to include.
   * @param {number} stepDays Timeline sampling step in days.
   * @returns {number} Whole number of sampling intervals in days, or 0 for invalid or reversed dates.
   */
  function getDurationThroughYear(startDate, endYear, stepDays){
    if (!(startDate instanceof Date) || !Number.isFinite(startDate.getTime())) return 0;
    if (!Number.isInteger(endYear) || endYear < 1 || endYear > 9998) return 0;
    if (!Number.isFinite(stepDays) || stepDays <= 0) return 0;
    const endDate = new Date(Date.UTC(endYear + 1,0,1));
    const availableDays = (endDate.getTime() - startDate.getTime()) / 86400000;
    if (!Number.isFinite(availableDays) || availableDays < stepDays) return 0;
    return Math.floor(availableDays / stepDays) * stepDays;
  }

  /** Checks whether a planet definition has a positive semimajor axis.
   * @param {object|null} planet Candidate orbital definition.
   * @returns {boolean} True if the orbital period can be estimated with Kepler's third law.
   */
  function isOrbitingPlanet(planet){
    if (!planet || !Array.isArray(planet.a) || planet.a.length === 0) return false;
    return Number.isFinite(planet.a[0]) && planet.a[0] > 0;
  }

  return {samplePair,getTraceSampleIndices,getSynodicPeriodDays,getDurationThroughYear};
})();
