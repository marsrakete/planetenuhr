'use strict';

const library = JSON.parse(document.getElementById('book-data').textContent);
const viewer = document.querySelector('dialog');

/** Choose a supported language from the URL or browser preferences. No arguments. @returns {string} Language code. */
function preferredLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(library.editions, requested)) return requested;
  for (const locale of navigator.languages) {
    const code = locale.split('-')[0];
    if (Object.hasOwn(library.editions, code)) return code;
  }
  return 'de';
}

/** Clone a detached component. @param {string} id Template id. @returns {Element} Component. */
function component(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

/** Build the download and open links for a book. @param {object} book Edition metadata. @param {string} lang UI language. @returns {Element} Edition. */
function editionCard(book, lang) {
  const card = component('edition');
  const copy = library.text[lang];
  const language = library.text[book.lang].language;
  const name = card.querySelector('h2');
  name.textContent = language;
  name.lang = book.lang;
  const cover = card.querySelector('.cover');
  cover.href = book.file;
  cover.setAttribute('aria-label', copy.open + ' · ' + language);
  cover.querySelector('img').src = book.cover;
  cover.querySelector('img').alt = book.title;
  const size = new Intl.NumberFormat(lang, {style:'unit',unit:'megabyte',maximumFractionDigits:1}).format(book.bytes / 1000000);
  card.querySelector('.stats').textContent = book.pages + ' ' + copy.pages + ' · ' + size;
  const download = card.querySelector('.download');
  download.href = book.file;
  download.setAttribute('aria-label', copy.download + ' · ' + language);
  download.querySelector('span').textContent = copy.download;
  return card;
}

/** Make a thumbnail and connect its enlarged view. @param {object} sample Page metadata. @returns {HTMLButtonElement} Preview button. */
function sampleButton(sample) {
  const button = component('sample');
  button.querySelector('img').src = sample.preview;
  button.querySelector('span').textContent = sample.title;
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click', () => {
    viewer.querySelector('strong').textContent = sample.title;
    const image = viewer.querySelector('img');
    image.src = sample.full;
    image.alt = sample.title;
    viewer.showModal();
    viewer.scrollTop = 0;
  });
  return button;
}

/** Render a complete edition selection. @param {string} lang Active language. @returns {void} */
function renderLibrary(lang) {
  const book = library.editions[lang];
  const copy = library.text[lang];
  document.documentElement.lang = lang;
  document.title = book.title + ' · Planetenuhr';
  for (const node of document.querySelectorAll('[data-label]')) node.textContent = copy[node.dataset.label];
  for (const a of document.querySelectorAll('[data-home]')) a.href = library.contact.website;
  document.querySelector('#languages').setAttribute('aria-label', copy.languages);
  for (const option of document.querySelectorAll('nav a')) {
    if (option.lang === lang) option.setAttribute('aria-current','page');
    else option.removeAttribute('aria-current');
  }
  document.querySelector('h1').textContent = book.title;
  document.querySelector('.intro').textContent = copy.intro.replace('{n}', book.entries);
  document.querySelector('.issue').textContent = book.edition;
  const rest = Object.values(library.editions).filter(other => other.lang !== lang);
  document.querySelector('.editions').replaceChildren(...[book, ...rest].map(item => editionCard(item, lang)));
  document.querySelector('.samples').replaceChildren(...book.samples.map(sampleButton));
  viewer.querySelector('.close').setAttribute('aria-label',copy.close);
  document.querySelector('#kofi').href = library.contact.kofi;
  document.querySelector('.copyright').textContent = '© ' + library.contact.copyright + ' ' + book.year;
  const mail = document.querySelector('.email');
  mail.href = 'mailto:' + library.contact.email;
  mail.textContent = library.contact.email;
}

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
renderLibrary(preferredLanguage());

