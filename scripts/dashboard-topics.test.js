const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const realm = vm.createContext({window:{}});
for (const file of ['js/data/translations.js','js/data/dashboard-topics-config.js','js/core/dashboard-topics.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),realm);
}
const topics = realm.window.PLANETENUHR_DASHBOARD_TOPICS_CONFIG;

/** Provides the attributes, events and dimensions used by the topic controller.
 * @param {string} [helpKey] Card identifier. @returns {object} DOM test double.
 */
function element(helpKey){
  const attributes = new Map();
  const classes = new Set();
  return {
    dataset:{helpKey}, children:[], hidden:false,
    classList:{
      toggle(name,value){ if (value) classes.add(name); else classes.delete(name); },
      contains(name){ return classes.has(name); }
    },
    appendChild(child){ this.children.push(child); },
    focus(){ this.focused = true; },
    addEventListener(name, callback){ this[name] = callback; },
    setAttribute(name, value){ attributes.set(name,value); },
    getAttribute(name){ return attributes.get(name); },
    hasAttribute(name){ return attributes.has(name); },
    toggleAttribute(name, value){ if (value) attributes.set(name,''); else attributes.delete(name); }
  };
}

test('topics filter current and late cards, reveal shared destinations and preserve independent hiding', () => {
  const overview = element('daily_highlights');
  const launch = element('rocket_launches');
  const about = element('about');
  about.hidden = true;
  const cards = [overview,about];
  const grid = {querySelectorAll:() => cards, contains:card => cards.includes(card)};
  const toolbar = element();
  const toggle = element();
  const document = element();
  const mobile = {...element(), matches:true};
  const events = [];
  const controller = realm.window.PLANETENUHR_DASHBOARD_TOPICS.create({
    document, grid, toolbar, toggle, mobile, topics, copy:realm.window.PLANETENUHR_TRANSLATIONS.de,
    buttonTemplate:{content:{firstElementChild:{cloneNode:() => element()}}},
    onChange:() => events.push('change'), onSelection:key => events.push(key)
  });
  const hidden = 'data-dashboard-topic-hidden';
  controller.select('overview');
  assert.equal(overview.hasAttribute(hidden),false);
  cards.push(launch);
  controller.applyCard(launch);
  assert.equal(launch.hasAttribute(hidden),true);
  assert.equal(controller.select('invalid'),false);
  assert.equal(controller.revealCard(launch),true);
  assert.equal(launch.hasAttribute(hidden),false);
  assert.equal(overview.hasAttribute(hidden),true);
  assert.equal(toolbar.children.find(button => button.dataset.dashboardTopic === 'spaceflight').getAttribute('aria-pressed'),'true');
  assert.equal(controller.revealCard(about),true);
  assert.equal(about.hasAttribute(hidden),false);
  assert.equal(about.hidden,true);
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'),'true');
  assert.equal(toolbar.classList.contains('is-open'),true);
  assert.equal(toolbar.children.at(-1).focused,true);
  toolbar.children[0].click();
  assert.equal(toggle.getAttribute('aria-expanded'),'false');
  assert.equal(toolbar.classList.contains('is-open'),false);
  assert.equal(toggle.focused,true);
  toggle.click();
  document.keydown({key:'Escape'});
  assert.equal(toggle.getAttribute('aria-expanded'),'false');
  assert.deepEqual(events,['change','change','change','overview']);
});

test('each configured topic and the toolbar have a label in all dashboard languages', () => {
  assert.equal(new Set(topics.overview).size,6);
  for (const language of ['de','en','fr']) {
    const copy = realm.window.PLANETENUHR_TRANSLATIONS[language];
    assert.ok(copy.dashboard_topics_label);
    for (const key of Object.keys(topics)) assert.ok(copy['dashboard_topic_' + key],key + ' ' + language);
  }
});
