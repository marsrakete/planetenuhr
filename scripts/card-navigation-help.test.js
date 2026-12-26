const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const realm = vm.createContext({window:{},URL,Date,Intl});
for (const file of ['js/core/date-time.js','js/core/dashboard-context.js','js/core/card-navigation.js','js/core/card-help.js','js/data/card-help-config.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), realm);
}

test('initial deep links follow layout changes until the first manual interaction', async () => {
  const timers = [];
  const browser = Object.assign(new EventTarget(), {
    AbortController,
    getComputedStyle:() => ({scrollMarginTop:'204px'}),
    setTimeout:callback => timers.push(callback),
    scrollBy:({top}) => { position -= top; }
  });
  let position = 1268;
  const card = {
    id:'skyCalendarCard', getAttribute:() => 'sky_calendar',
    getClientRects:() => [{}], getBoundingClientRect:() => ({top:position})
  };
  const input = new AbortController();
  const navigation = realm.window.PLANETENUHR_CARD_NAVIGATION.create({
    window:browser, document:{querySelectorAll:() => [card]}
  });
  const schedule = callback => callback();
  navigation.setRequestedCardKey('unknown');
  await navigation.positionInitialCard(Promise.resolve(),schedule,input.signal);
  assert.equal(timers.length,0);
  navigation.setRequestedCardKey('sky_calendar');
  await navigation.positionInitialCard(Promise.resolve(),schedule,input.signal);
  assert.equal(position,204);
  position += 500;
  timers.shift()();
  assert.equal(position,204);
  input.abort();
  position = -200;
  for (const callback of timers) callback();
  assert.equal(position,-200);
  await navigation.positionInitialCard(Promise.resolve(),schedule,input.signal);
  assert.equal(position,-200);
  const delayed = new AbortController();
  const pending = navigation.positionInitialCard(Promise.resolve(),schedule,delayed.signal);
  delayed.abort();
  await pending;
  assert.equal(position,-200);
});

test('card links retain selection, stable anchors and existing query/hash data without navigation', () => {
  let focused = false;
  const scrolled = [];
  const classOperations = [];
  const cardClasses = new Set();
  const card = {id:'',getAttribute:() => 'moon_nodes',setAttribute(){},
    offsetWidth:800,
    classList:{
      add:value => {classOperations.push(['add',value]);cardClasses.add(value);},
      remove:value => {classOperations.push(['remove',value]);cardClasses.delete(value);},
      contains:value => cardClasses.has(value)
    },
    focus:options => {assert.equal(options.preventScroll, true);focused = true;},scrollIntoView:options => scrolled.push(options)};
  const updates = [];
  const browser = {location:{href:'https://example.test/planetenuhr/?extra=yes#old'},
    history:{replaceState:(state,title,url) => updates.push(url)},matchMedia:() => ({matches:true}),
    setTimeout:() => 1,clearTimeout(){},
    PLANETENUHR_DASHBOARD_CONTEXT:realm.window.PLANETENUHR_DASHBOARD_CONTEXT};
  const selection = {date:new Date(2026,9,27,12),location:{key:'berlin',name:'Berlin'},language:'fr'};
  const controller = realm.window.PLANETENUHR_CARD_NAVIGATION.create({window:browser,
    document:{querySelectorAll:() => [card]},getContext:() => selection,
    formatDateKey:realm.window.PLANETENUHR_DATE_TIME.formatDateKey});
  controller.applyCardAnchorIds();
  assert.equal(card.id, 'card-moon_nodes');
  assert.equal(controller.cardElementFromParameter('card-moon_nodes'), card);
  const link = new URL(controller.dailyHighlightCardUrl('moon_nodes'));
  assert.equal(link.searchParams.get('date'), '20261027');
  assert.equal(link.searchParams.get('extra'), 'yes');
  assert.equal(link.searchParams.get('place'), 'Berlin');
  assert.equal(link.searchParams.get('lang'), 'fr');
  assert.equal(link.hash, '#card-moon_nodes');
  controller.openDailyHighlightCard('moon_nodes');
  assert.equal(focused, true);
  assert.equal(scrolled[0].behavior, 'auto');
  assert.equal(cardClasses.has('is-navigation-highlight'), true);
  assert.deepEqual(classOperations.slice(-2), [['remove','is-navigation-highlight'],['add','is-navigation-highlight']]);
  assert.equal(new URL(updates[0], browser.location.href).hash, '#old');
  controller.openDailyHighlightCard('moon_nodes');
  assert.deepEqual(classOperations.slice(-2), [['remove','is-navigation-highlight'],['add','is-navigation-highlight']]);
  controller.applyCardAnchorIds();
  assert.equal(card.id, 'card-moon_nodes');
});

test('destination highlight begins after smooth scrolling ends', () => {
  const classNames = new Set();
  const listeners = new Map();
  const clearedTimeouts = [];
  let pendingTimeout = null;
  const card = {id:'',offsetWidth:800,getAttribute:() => 'moon_nodes',setAttribute(){},
    getBoundingClientRect:() => ({top:900}),
    classList:{add:value => classNames.add(value),remove:value => classNames.delete(value),contains:value => classNames.has(value)},
    focus(){},scrollIntoView:options => assert.equal(options.behavior,'smooth')};
  const document = {querySelectorAll:() => [card],
    addEventListener:(name,callback) => listeners.set(name,callback),
    removeEventListener:(name,callback) => {if (listeners.get(name) === callback) listeners.delete(name);}};
  const browser = {location:{href:'https://example.test/'},history:{replaceState(){}},
    matchMedia:() => ({matches:false}),setTimeout:(callback,delay) => {pendingTimeout = {callback,delay};return 7;},
    clearTimeout:id => clearedTimeouts.push(id),PLANETENUHR_DASHBOARD_CONTEXT:realm.window.PLANETENUHR_DASHBOARD_CONTEXT};
  const selection = {date:new Date(2026,9,27,12),location:{key:'berlin',name:'Berlin'},language:'de'};
  const controller = realm.window.PLANETENUHR_CARD_NAVIGATION.create({window:browser,document,
    getContext:() => selection,formatDateKey:realm.window.PLANETENUHR_DATE_TIME.formatDateKey});
  controller.applyCardAnchorIds();
  controller.openDailyHighlightCard('moon_nodes');
  assert.equal(classNames.has('is-navigation-highlight'),false);
  assert.equal(pendingTimeout.delay,1400);
  listeners.get('scrollend')();
  assert.equal(classNames.has('is-navigation-highlight'),true);
  assert.deepEqual(clearedTimeouts,[7]);
  assert.equal(listeners.has('scrollend'),false);
});

test('reduced motion keeps a static destination ring visible before removing it', () => {
  const classes = new Set();
  const timeouts = [];
  const card = {id:'',offsetWidth:700,getAttribute:() => 'moon_nodes',setAttribute(){},classList:{
    add:value => classes.add(value),remove:value => classes.delete(value),contains:value => classes.has(value)
  },focus(){},scrollIntoView:options => assert.equal(options.behavior,'auto')};
  const document = {querySelectorAll:() => [card]};
  const browser = {location:{href:'https://example.test/'},history:{replaceState(){}},
    matchMedia:() => ({matches:true}),setTimeout:(callback,delay) => {timeouts.push({callback,delay});return timeouts.length;},
    clearTimeout(){},PLANETENUHR_DASHBOARD_CONTEXT:realm.window.PLANETENUHR_DASHBOARD_CONTEXT};
  const selection = {date:new Date(2026,9,27,12),location:{key:'berlin',name:'Berlin'},language:'de'};
  const controller = realm.window.PLANETENUHR_CARD_NAVIGATION.create({window:browser,document,
    getContext:() => selection,formatDateKey:realm.window.PLANETENUHR_DATE_TIME.formatDateKey});
  controller.applyCardAnchorIds();
  controller.openDailyHighlightCard('moon_nodes');
  assert.equal(classes.has('is-navigation-highlight'),true);
  assert.equal(timeouts[0].delay,2600);
  timeouts[0].callback();
  assert.equal(classes.has('is-navigation-highlight'),false);
});

test('help retains localized Moon-node explanation and formula conversion without KaTeX', () => {
  for (const language of ['en','de','fr']) {
    const controller = realm.window.PLANETENUHR_HELP.create({window:{},document:{},
      config:realm.window.PLANETENUHR_CARD_HELP,getLanguage:() => language});
    const pack = controller.currentCardHelpPack();
    assert.ok(pack.cards.moon_nodes.markerNote.length > 50);
    const formula = controller.helpFormulaTextToLatex('Δ λ π cos φ ≈ 1°');
    assert.ok(formula.includes('\\Delta'));
    assert.ok(formula.includes('\\cos'));
    assert.ok(formula.includes('^\\circ'));
    assert.doesNotThrow(() => controller.renderHelpMathInElement({}));
  }
});

test('late KaTeX availability is detected without rebuilding help and renderer failure keeps the fallback', () => {
  const calls = [];
  const classes = new Set();
  const node = {innerHTML:'Δ ≈ 1°',classList:{add:value => classes.add(value),remove:value => classes.delete(value)}};
  const root = {querySelectorAll:() => [node]};
  const browser = {Node:{TEXT_NODE:3,ELEMENT_NODE:1}};
  const controller = realm.window.PLANETENUHR_HELP.create({window:browser,
    document:{createElement:() => ({childNodes:[{nodeType:3,textContent:'Δ ≈ 1°'}]})},
    config:{},getLanguage:() => 'en'});
  controller.renderHelpMathInElement(root);
  assert.equal(classes.size, 0);
  browser.katex = {render:(latex, target) => calls.push({latex,target})};
  controller.renderHelpMathInElement(root);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].target, node);
  assert.ok(calls[0].latex.includes('\\Delta'));
  assert.equal(classes.has('is-katex'), true);
  browser.katex.render = () => {throw new Error('parse');};
  controller.renderHelpMathInElement(root);
  assert.equal(classes.has('is-katex'), false);
  assert.equal(node.innerHTML, 'Δ ≈ 1°');
});
