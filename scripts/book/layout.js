'use strict';

/** Clone the first element in a book template. @param {string} id Template ID. @returns {Element} Detached element. */
function clone(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

/** Set optional copy and hide absent fields. @param {Element} node Target. @param {string} value Copy. @returns {void} */
function put(node, value) {
  node.hidden = !value;
  node.textContent = value || '';
}

/** Import the same templates and version used by the dashboard. No arguments. @returns {Promise<void>} Loaded artwork. */
async function prepare() {
  const html = await (await fetch('/index.html')).text();
  const app = new DOMParser().parseFromString(html, 'text/html');
  for (const element of app.querySelectorAll('template[id^="knowledge"],#spacecraftVisualTemplate,#celestialBodyTemplates,meta[name="planetenuhr-version"]')) {
    document.body.append(element);
  }
  await window.PLANETENUHR_BODY_VISUALS.loadTemplates(document.getElementById('celestialBodyTemplates'));
  await Promise.all(['400 12pt Source', '700 12pt Source', '400 20pt Bodoni', '400 21pt Logo'].map(font => document.fonts.load(font)));
}

/** Place the OG illustration behind the title. @param {object} book Edition metadata. @returns {Promise<Element>} Cover. */
async function cover(book) {
  const page = clone('cover');
  const svg = new DOMParser().parseFromString(book.art, 'image/svg+xml').documentElement;
  if (svg.querySelectorAll('[data-planet] [data-body-disc]').length !== 8) {
    throw new Error('Incomplete planet artwork on cover');
  }
  svg.querySelectorAll('title,desc,style,svg > text,#topics,svg > rect:not([width="1200"]),svg > path:last-child').forEach(node => node.remove());
  svg.setAttribute('viewBox', '545 -235 700 993.24');
  const sky = svg.querySelector('rect[width="1200"]');
  sky.setAttribute('y', '-235');
  sky.setAttribute('height', '995');
  page.querySelector('.art').append(document.importNode(svg, true));
  put(page.querySelector('b'), book.kicker);
  put(page.querySelector('h1'), book.title);
  put(page.querySelector('p'), book.subtitle.replace('{n}', book.entries.length));
  put(page.querySelector('.signature span'), book.edition);
  return page;
}

/** Create a measured A5 page. @param {string} title Running title. @param {string} label Topic. @returns {Element} Attached page. */
function sheet(title, label) {
  const page = clone('page');
  put(page.querySelector('header span'), title);
  put(page.querySelector('header b'), label);
  document.querySelector('main').append(page);
  return page;
}

/** Check the printable region. @param {Element} page Sheet. @returns {boolean} True if the content exceeds its bounds. */
function overflow(page) {
  const region = page.querySelector('section');
  return region.scrollHeight > region.clientHeight + 1 || region.scrollWidth > region.clientWidth + 1;
}

/** Arrange the six original timeline stages in two reading columns. @param {SVGElement} svg History graphic. @returns {void} */
function timeline(svg) {
  svg.classList.remove('knowledge-drawing-portrait');
  const stages = svg.querySelector('[data-history-stages]');
  const step = window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG.scenes['cosmic-history'].stageStep;
  const rows = Math.ceil(stages.children.length / 2);
  svg.setAttribute('viewBox', '0 0 720 ' + rows * step);
  const line = svg.querySelector(':scope > line');
  line.setAttribute('y2', (rows - 1) * step + 25);
  const second = line.cloneNode(true);
  second.setAttribute('transform', 'translate(360 0)');
  line.after(second);
  for (let i = rows; i < stages.children.length; i++) {
    stages.children[i].setAttribute('transform', 'translate(360 ' + (i - rows) * step + ')');
  }
}

/** Build an entry from the localized original. @param {object} book Edition. @param {object} entry App data. @returns {Element} Its first sheet. */
function article(book, entry) {
  const copy = entry.texts[book.lang];
  const topic = book.ui['knowledge_kind_' + entry.kind];
  const page = sheet(book.title, topic);
  page.id = entry.id;
  const item = clone('entry');
  page.querySelector('section').append(item);
  put(item.querySelector('h2'), copy.title);
  const quote = item.querySelector('blockquote');
  put(quote, copy.mnemonic || entry.original?.text);
  if (entry.original) quote.lang = entry.original.language;
  if (!copy.mnemonic && entry.original?.language !== book.lang) put(item.querySelector('.subtitle'), copy.subtitle);
  put(item.querySelector('.explanation'), copy.explanation);
  put(item.querySelector('.closing'), copy.closing);
  put(item.querySelector('aside'), copy.note);
  if (entry.ownWording) put(item.querySelector('small'), book.ui.knowledge_own_wording);
  const facts = item.querySelector('dl');
  for (const [key, value] of copy.facts || []) {
    const fact = clone('fact');
    put(fact.querySelector('dt'), key);
    put(fact.querySelector('dd'), value);
    facts.append(fact);
    facts.hidden = false;
  }
  const figure = item.querySelector('figure');
  window.PLANETENUHR_KNOWLEDGE_GRAPHICS.create(figure, window.PLANETENUHR_BODY_VISUALS, window.PLANETENUHR_SPACECRAFT_VISUALS).render(entry.id, book.lang);
  const history = figure.querySelector('.knowledge-drawing-history');
  if (history) timeline(history);
  if (overflow(page)) page.classList.add('compact');
  if (overflow(page)) page.classList.add('dense');
  if (overflow(page)) {
    const next = sheet(book.title, topic);
    next.classList.add('compact');
    const flow = item.cloneNode(false);
    flow.append(item.querySelector('h2').cloneNode(true));
    next.querySelector('section').append(flow);
    // Keep an explanation or fact list with its closing note.
    let first = item.querySelector('.explanation');
    if (!facts.hidden) first = facts;
    while (first) {
      const following = first.nextElementSibling;
      flow.append(first);
      first = following;
    }
    for (const part of [page, next]) {
      part.classList.remove('compact', 'dense');
      if (overflow(part)) part.classList.add('compact');
    }
    if (overflow(page) || overflow(next)) throw new Error('Article overflow: ' + entry.id);
  }
  return page;
}

/** Add rows without breaking a row across pages. @param {object} book Edition. @param {string} title Section heading. @param {Element[]} rows Complete rows. @returns {void} */
function listing(book, title, rows) {
  let page;
  for (const row of rows) {
    if (page) page.querySelector('section').append(row);
    if (!page || overflow(page)) {
      page = sheet(book.title, title);
      const heading = clone('heading');
      put(heading, title);
      page.querySelector('section').append(heading, row);
      if (overflow(page)) throw new Error('Oversized row: ' + row.textContent);
    }
  }
}

/** Create a clickable reference. @param {string} target URL or fragment. @param {string} text Label. @returns {HTMLAnchorElement} Link. */
function link(target, text) {
  const a = clone('link');
  a.href = target;
  a.textContent = text;
  return a;
}

/** Assemble the imprint. @param {object} book Edition. @returns {Element} Final page. */
function imprint(book) {
  const page = clone('imprint');
  put(page.querySelector('h2'), book.imprint);
  put(page.querySelector('h3'), book.title);
  put(page.querySelector('.issue'), book.edition);
  const {copyright, email, website, kofi} = book.contact;
  put(page.querySelector('p'), '© ' + copyright + ' ' + book.year);
  const mail = page.querySelector('.email');
  mail.href = 'mailto:' + email;
  mail.textContent = email;
  page.querySelector('img').src = book.qr;
  const site = page.querySelector('.site');
  site.href = website;
  site.textContent = website;
  const support = page.querySelector('.support');
  support.href = kofi;
  support.textContent = book.support;
  return page;
}

/** Render the entire book in configuration order. @param {object} book Metadata and localized labels. @returns {Promise<number>} Verified sheet count. */
window.renderBook = async function renderBook(book) {
  await prepare();
  book.entries = window.PLANETENUHR_MNEMONICS.entries;
  book.ui = window.PLANETENUHR_TRANSLATIONS[book.lang];
  book.title = book.ui.title_sky_knowledge;
  document.title = book.title;
  document.documentElement.lang = book.lang;
  const main = document.querySelector('main');
  main.append(await cover(book));
  const rows = [];
  const sources = [];
  for (const [index, entry] of book.entries.entries()) {
    const row = clone('row');
    row.href = '#' + entry.id;
    put(row.querySelector('b'), String(index + 1).padStart(2, '0'));
    put(row.querySelector('span'), entry.texts[book.lang].title);
    rows.push(row);
    const group = clone('source');
    group.id = 'source-' + entry.id;
    const back = group.querySelector('.back');
    back.href = '#' + entry.id;
    back.textContent = (index + 1) + '   ' + entry.texts[book.lang].title;
    for (const src of entry.sources) group.append(link(src.url, src.label));
    sources.push(group);
  }
  listing(book, book.contents, rows);
  const articles = book.entries.map(entry => article(book, entry));
  listing(book, book.sources, sources);
  main.append(imprint(book));
  const pages = Array.from(main.children);
  for (const [i, page] of pages.entries()) {
    page.dataset.page = i + 1;
    const number = page.querySelector('footer strong');
    if (number) put(number, i + 1);
  }
  for (const [i, page] of articles.entries()) {
    put(rows[i].querySelector('strong'), page.dataset.page);
    const nav = page.querySelector('nav');
    nav.append(link('#source-' + page.id, book.sources + ' · ' + sources[i].closest('article').dataset.page));
    nav.append(book.ui.knowledge_related);
    for (const id of book.entries[i].related || []) {
      nav.append(link('#' + id, book.page + ' ' + document.getElementById(id).dataset.page));
    }
  }
  await document.fonts.ready;
  await main.querySelector('img').decode();
  for (const page of pages) {
    if (page.querySelector('section') && overflow(page)) throw new Error('Page overflow: ' + page.dataset.page);
    if (page.scrollWidth > page.clientWidth + 1 || page.scrollHeight > page.clientHeight + 1) throw new Error('Sheet overflow: ' + page.dataset.page);
  }
  return pages.length;
};
