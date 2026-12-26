const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parse} = require('parse5');

/** Checks unique IDs and single-use slots, including inert template contents.
 * No parameters. @returns {void}
 */
function checkDashboardMarkup(){
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const nodes = [parse(html, {sourceCodeLocationInfo:true})];
  const ids = new Map();
  const slots = new Map([['data-knowledge-facts', 0], ['data-knowledge-related', 0]]);
  while (nodes.length) {
    const node = nodes.pop();
    if (node.content) nodes.push(node.content);
    nodes.push(...(node.childNodes || []));
    for (const attr of node.attrs || []) {
      if (attr.name === 'id') {
        const line = node.sourceCodeLocation.startLine;
        assert.ok(!ids.has(attr.value), attr.value + ' at lines ' + line + ' and ' + ids.get(attr.value));
        ids.set(attr.value, line);
      }
      if (slots.has(attr.name)) slots.set(attr.name, slots.get(attr.name) + 1);
    }
  }
  for (const [slot, count] of slots) assert.equal(count, 1, slot);
  for (const id of ['knowledgeFactTemplate', 'knowledgeRelatedTemplate', 'constellationIllustrationTemplate']) {
    assert.ok(ids.has(id), id);
  }
}
test('Dashboard IDs and knowledge slots are unique including templates', checkDashboardMarkup);
