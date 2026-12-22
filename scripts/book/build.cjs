const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const QRCode = require('qrcode');
const { PDFDocument, PDFName } = require('pdf-lib');
const labels = require('./labels.json');
const { buildDownloads, references } = require('./downloads.cjs');
const { readSourceSvg } = require('../build-og-images');
const root = path.resolve(__dirname, '../..');
const origin = 'http://book.test';
const types = {'.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.ttf':'font/ttf'};

/** Serve only repository files to the isolated print page. @param {import('playwright').Route} route Browser request. @returns {Promise<void>} Completed response. */
async function serve(route) {
  const url = new URL(route.request().url());
  let name = url.pathname;
  if (name === '/') name = '/scripts/book/book.html';
  const file = path.resolve(root, '.' + name);
  if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
  const type = types[path.extname(file)];
  if (!type) return route.abort();
  await route.fulfill({body:await fs.readFile(file), contentType:type + '; charset=utf-8'});
}

/** Format the edition using Berlin calendar days. @param {string} lang Locale. @param {Date} date Build instant. @returns {object} Translated labels and year. */
function edition(lang, date) {
  if (!Object.hasOwn(labels, lang)) throw new RangeError('Unsupported language');
  const timeZone = 'Europe/Berlin';
  const display = new Intl.DateTimeFormat(lang, {dateStyle:'long', timeZone}).format(date);
  const year = new Intl.DateTimeFormat('de', {year:'numeric', timeZone}).format(date);
  return {...labels[lang], lang, year, edition:labels[lang].edition.replace('{date}', display)};
}

/** Generate an A5 edition and verify physical pagination. @param {import('playwright').Browser} browser Chromium. @param {object} book Edition. @param {string} output Target path. @returns {Promise<object>} Metadata and preview positions for the saved PDF. */
async function printBook(browser, book, output) {
  const page = await browser.newPage({locale:book.lang});
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  page.on('requestfailed', request => errors.push(new Error(request.url())));
  try {
    await page.route('**/*', serve);
    await page.emulateMedia({media:'print'});
    await page.goto(origin + '/');
    const count = await page.evaluate(data => window.renderBook(data), book);
    await page.waitForLoadState('networkidle');
    if (errors.length) throw errors[0];
    const bytes = await page.pdf({preferCSSPageSize:true, printBackground:true, tagged:true, outline:true});
    const pdf = await PDFDocument.load(bytes);
    if (pdf.getPageCount() !== count) throw new Error('Printed page count differs from layout');
    for (const sheet of pdf.getPages()) {
      if (Math.abs(sheet.getWidth() * 25.4 / 72 - 148) > 0.6 || Math.abs(sheet.getHeight() * 25.4 / 72 - 210) > 0.6) throw new Error('Unexpected page size');
    }
    const urls = new Set();
    for (const sheet of pdf.getPages()) {
      for (const ref of sheet.node.Annots()?.asArray() || []) {
        const action = pdf.context.lookup(ref).lookup(PDFName.of('A'));
        const uri = action?.lookup(PDFName.of('URI'))?.decodeText();
        if (uri) urls.add(uri);
      }
    }
    for (const uri of urls) {
      if (!/^(https:|mailto:)/.test(uri)) throw new Error('Invalid PDF link: ' + uri);
    }
    for (const url of [book.contact.website, book.contact.kofi, 'mailto:' + book.contact.email]) {
      if (!urls.has(url)) throw new Error('Missing PDF link: ' + url);
    }
    const file = 'himmelswissen-' + book.lang + '.pdf';
    await fs.writeFile(path.join(output, file), bytes);
    console.log(file, count, 'pages');
    return {...await references(page), file, pages:count, bytes:bytes.length,
      lang:book.lang, edition:book.edition, year:book.year};
  } finally {
    await page.close();
  }
}

/** Build all configured languages from local assets. No parameters. @returns {Promise<void>} Completed build. */
async function main() {
  const output = path.join(root, 'books');
  await fs.mkdir(output, {recursive:true});
  const contact = require('../../config/impressum.json');
  for (const key of ['copyright', 'email', 'website', 'kofi']) {
    if (typeof contact[key] !== 'string' || !contact[key].trim()) {
      throw new Error('Missing config/impressum.json field: ' + key);
    }
  }
  for (const url of [contact.website, contact.kofi]) {
    if (new URL(url).protocol !== 'https:') throw new Error('Expected HTTPS: ' + url);
  }
  const qr = await QRCode.toDataURL(contact.website, {width:600, margin:4, errorCorrectionLevel:'Q'});
  const art = await readSourceSvg(root, require('../../config/og-image.config.json'));
  const now = new Date();
  const browser = await chromium.launch();
  try {
    const books = [];
    for (const lang of Object.keys(labels)) {
      books.push(await printBook(browser, {...edition(lang, now), contact, qr, art}, output));
    }
    await buildDownloads({browser, output, books, contact});
    console.log('books/index.html + books/image_og.jpg');
  } finally {
    await browser.close();
  }
}

module.exports = {edition};
if (require.main === module) main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
