const assert = require('node:assert/strict');
const {test} = require('node:test');
const {edition} = require('./book/build.cjs');

/** Verify translated dates at Berlin midnight. No parameters. @returns {void} */
test('book metadata follows the Berlin edition date in every language', () => {
  const instant = new Date('2026-12-31T23:00:00Z');
  assert.equal(edition('de', instant).edition, 'Ausgabe vom 1. Januar 2027');
  assert.equal(edition('en', instant).edition, 'Edition of January 1, 2027');
  assert.equal(edition('fr', instant).edition, 'Édition du 1 janvier 2027');
  assert.equal(edition('de', new Date(instant.getTime() - 1)).year, '2026');
  assert.throws(() => edition('es', instant), RangeError);
  assert.throws(() => edition('de', new Date(NaN)), RangeError);
});
