const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs/promises');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const sharp = require('sharp');
const {references, buildDownloads} = require('./downloads.cjs');
const contact = require('../../config/impressum.json');
const output = path.resolve(__dirname, '../../books');

/** Verify generated previews and local downloads after the book build.
 * @param {import('node:test').TestContext} t Browser cleanup. @returns {Promise<void>} Completed smoke checks.
 */
test('download page presents the chosen edition, local PDF links, accessible previews and OG art', async t => {
  const og = await sharp(path.join(output, 'image_og.jpg')).metadata();
  assert.equal(og.width, 1200);
  assert.equal(og.height, 630);
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [locale, width, expected] of [['fr-FR',375,'fr'], ['en-GB',320,'en'], ['de-DE',1366,'de']]) {
    const page = await browser.newPage({locale, viewport:{width, height:850}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const file = 'himmelswissen-' + expected + '.pdf';
    page.on('requestfailed', request => {
      // Chromium cancels the navigation when it hands the PDF to the download manager.
      if (request.url().endsWith('/' + file) && request.failure()?.errorText === 'net::ERR_ABORTED') return;
      errors.push(request.url());
    });
    await page.goto(pathToFileURL(path.join(output, 'index.html')).href);
    assert.equal(await page.locator('html').getAttribute('lang'), expected);
    assert.equal(await page.locator('article').count(), 3);
    const button = page.locator('.download').first();
    assert.equal(await button.getAttribute('href'), file);
    assert.equal(await page.locator('.cover').first().getAttribute('href'), file);
    const download = page.waitForEvent('download', {timeout:10000});
    await button.click();
    const result = await download;
    assert.equal(result.suggestedFilename(), file);
    assert.equal(await result.failure(), null);
    assert.ok((await fs.readFile(await result.path())).equals(await fs.readFile(path.join(output, file))));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.equal(await page.locator('.sample').count(), 3);
    for (const sample of await page.locator('.sample').all()) {
      await sample.click();
      const image = page.locator('dialog[open] img');
      await image.evaluate(node => node.decode());
      assert.equal(await image.evaluate(node => node.naturalWidth),1500);
      assert.equal(await image.getAttribute('alt'), await sample.innerText());
      await page.keyboard.press('Escape');
      assert.ok(await page.locator('dialog').isHidden());
    }
    await page.locator('footer summary').click();
    const mail = page.locator('footer .email');
    assert.equal(await mail.innerText(), contact.email);
    assert.equal(await mail.getAttribute('href'), 'mailto:' + contact.email);
    const year = await page.evaluate(() => JSON.parse(document.getElementById('book-data').textContent).editions.de.year);
    assert.equal(await page.locator('.copyright').innerText(), '© ' + contact.copyright + ' ' + year);
    assert.equal(await page.locator('#kofi').getAttribute('href'), contact.kofi);
    for (const home of await page.locator('[data-home]').all()) {
      assert.equal(await home.getAttribute('href'), contact.website);
    }
    await page.locator('nav [lang="en"]').click();
    await page.waitForURL('**/*?lang=en');
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.match(await page.locator('[property="og:image"]').getAttribute('content'), /\/books\/image_og\.jpg$/);
    assert.deepEqual(errors, []);
    await page.close();
  }
});

/** Verify the build contract and selection by topic rather than fixed page numbers.
 * No parameters. @returns {Promise<void>} Completed checks.
 */
test('sample selection reads the rendered positions and falls back when a topic is absent', async () => {
  assert.equal(typeof buildDownloads, 'function');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent('<article class="sheet" id="new" data-page="14"><h2>New</h2></article><article class="sheet" id="earth-seasons" data-page="42"><h2>Winter</h2></article>');
    const data = await references(page);
    assert.equal(data.entries, 2);
    assert.deepEqual(data.samples.map(item => item.page), [42,14]);
  } finally {
    await browser.close();
  }
});
