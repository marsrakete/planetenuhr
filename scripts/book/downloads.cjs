const fs = require('node:fs/promises');
const path = require('node:path');
const {execFile} = require('node:child_process');
const execute = require('node:util').promisify(execFile);
const {pathToFileURL} = require('node:url');
const sharp = require('sharp');
const text = require('./site/copy.json');
const assets = path.join(__dirname, 'site');
const root = path.resolve(__dirname, '../..');
const topics = ['galilean-moons', 'moon-apparent-size', 'earth-seasons'];

/** Capture entry locations after the book's pagination pass. @param {import('playwright').Page} page Print document. @returns {Promise<object>} Localized page references. */
async function references(page) {
  return page.evaluate(ids => {
    const entries = Array.from(document.querySelectorAll('.sheet[id]'));
    const selected = ids.map(id => document.getElementById(id)).filter(Boolean);
    for (const entry of entries) {
      if (selected.length >= ids.length) break;
      if (!selected.includes(entry)) selected.push(entry);
    }
    const samples = selected.map(node => ({
      title:node.querySelector('h2').textContent,
      page:Number(node.dataset.page),
      id:node.id
    }));
    return {title:document.title, entries:entries.length, samples};
  }, topics);
}

/** Render one PDF page through Poppler. @param {string} file PDF path. @param {number} number One-based page. @param {number} width Raster width. @returns {Promise<Buffer>} PNG bytes. */
async function raster(file, number, width) {
  const args = ['-f',String(number),'-l',String(number),'-singlefile','-scale-to-x',String(width),'-scale-to-y','-1','-png',file];
  const {stdout} = await execute('pdftoppm', args, {encoding:'buffer', maxBuffer:16000000, windowsHide:true});
  return stdout;
}

/** Save a real cover and sample images. @param {string} output Books folder. @param {object} book PDF metadata. @returns {Promise<void>} Completed exports. */
async function previews(output, book) {
  const pdf = path.join(output, book.file);
  const cover = await raster(pdf, 1, 850);
  book.cover = 'cover-' + book.lang + '.webp';
  await sharp(cover).webp({quality:95}).toFile(path.join(output, book.cover));
  for (const sample of book.samples) {
    const png = await raster(pdf, sample.page, 1500);
    const base = sample.id + '-' + book.lang;
    sample.preview = base + '-thumb.webp';
    sample.full = base + '.webp';
    await sharp(png).webp({quality:94}).toFile(path.join(output, sample.full));
    await sharp(png).resize(580).webp({quality:90}).toFile(path.join(output, sample.preview));
  }
}

/** Copy the local fonts and static download assets including licenses. @param {string} output Books folder. @returns {Promise<void>} Assets copied. */
async function copyAssets(output) {
  const fonts = path.join(root,'node_modules/@fontsource');
  for (const name of ['site.js','site.css','sky.svg']) await fs.copyFile(path.join(assets,name), path.join(output,name));
  await fs.copyFile(path.join(root,'favicon.svg'),path.join(output,'moon.svg'));
  for (const [family, weight, name] of [['bodoni-moda',400,'bodoni'],['source-sans-3',400,'source'],['source-sans-3',700,'source-bold']]) {
    const source = path.join(fonts,family,'files',family + '-latin-' + weight + '-normal.woff2');
    await fs.copyFile(source, path.join(output, name + '.woff2'));
    if (weight === 400) await fs.copyFile(path.join(fonts,family,'LICENSE'), path.join(output,name + '-LICENSE.txt'));
  }
}

/** Render static German content for non-script clients, metadata and the sharing artwork. @param {import('playwright').Page} page Local page. @param {string} url Public directory URL. @returns {Promise<string>} HTML snapshot. */
async function snapshot(page, url) {
  return page.evaluate(async base => {
    const title = document.title;
    const intro = document.querySelector('.intro').textContent;
    const image = new URL('image_og.jpg', base).href;
    document.querySelector('link[rel=canonical]').href = base;
    document.querySelector('meta[name=description]').content = intro;
    document.querySelector('meta[name="twitter:image"]').content = image;
    const fields = {title,description:intro,url:base,image,'image:alt':library.text.de.alt};
    for (const [name,value] of Object.entries(fields)) {
      document.querySelector('meta[property="og:' + name + '"]').content = value;
    }
    const html = '<!doctype html>\n' + document.documentElement.outerHTML;
    const social = document.getElementById('social').content.firstElementChild.cloneNode(true);
    social.querySelector('h1').textContent = library.editions.de.title;
    const covers = document.querySelectorAll('.editions .cover');
    for (const index of [1,0,2]) social.querySelector('.shelf').append(covers[index].cloneNode(true));
    document.body.replaceChildren(social);
    await document.fonts.ready;
    for (const img of document.images) await img.decode();
    return html;
  }, url);
}

/** Generate the download directory and its standalone social image. @param {object} options Browser, target, contact links and PDF list. @returns {Promise<void>} Ready static site. */
async function buildDownloads({browser, output, contact, books}) {
  const editions = {};
  for (const book of books) {
    await previews(output, book);
    editions[book.lang] = book;
  }
  await copyAssets(output);
  const data = JSON.stringify({contact,editions,text}).replaceAll('<','\\u003c');
  const template = await fs.readFile(path.join(assets,'site.html'),'utf8');
  const target = path.join(output,'index.html');
  await fs.writeFile(target, template.replace('id="book-data">', () => 'id="book-data">' + data));
  const page = await browser.newPage({locale:'de',viewport:{width:1200,height:630}});
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  page.on('requestfailed', request => errors.push(new Error(request.url())));
  try {
    await page.goto(pathToFileURL(target).href);
    const html = await snapshot(page, new URL('books/',contact.website).href);
    await page.screenshot({path:path.join(output,'image_og.jpg'),type:'jpeg',quality:94});
    if (errors.length) throw errors[0];
    await fs.writeFile(target, html);
  } finally {
    await page.close();
  }
}

module.exports = {buildDownloads, references};

