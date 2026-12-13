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
    dataset:{helpKey}, children:[], hidden:false, scrollLeft:0, bounds:{left:0,right:100},
    classList:{
      toggle(name,value){ if (value) classes.add(name); else classes.delete(name); },
      contains(name){ return classes.has(name); }
    },
    appendChild(child){
      if (child.parentElement) child.parentElement.children = child.parentElement.children.filter(item => item !== child);
      this.children.push(child);
      child.parentElement = this;
    },
    getBoundingClientRect(){ return this.bounds; },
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
  const desktopHost = element();
  const mobileHost = element();
  const mobile = {...element(), matches:true};
  const events = [];
  const controller = realm.window.PLANETENUHR_DASHBOARD_TOPICS.create({
    grid, toolbar, desktopHost, mobileHost, mobile, topics, copy:realm.window.PLANETENUHR_TRANSLATIONS.de,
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
  assert.equal(toolbar.parentElement,mobileHost);
  toolbar.children.at(-1).bounds = {left:300,right:400};
  toolbar.scrollLeft = 0;
  controller.select('all');
  assert.equal(toolbar.scrollLeft,308,'active offscreen topic is revealed horizontally');
  mobile.matches = false;
  mobile.change();
  assert.equal(toolbar.parentElement,desktopHost);
  assert.equal(toolbar.scrollLeft,0);
  assert.equal(mobileHost.children.length,0);
  mobile.matches = true;
  mobile.change();
  assert.equal(toolbar.parentElement,mobileHost);
  assert.equal(desktopHost.children.length,0);
  toolbar.children[0].click();
  assert.equal(toolbar.children[0].getAttribute('aria-pressed'),'true');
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
