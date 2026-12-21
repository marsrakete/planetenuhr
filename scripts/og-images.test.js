const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const sharp = require('sharp');
const { test } = require('node:test');
const { buildOgImages, readSourceSvg } = require('./build-og-images');

/** Creates an isolated SVG/config fixture and registers its cleanup.
 * @param {import('node:test').TestContext} context Test cleanup owner.
 * @param {object} [changes] Render/output settings overriding the fixture defaults.
 * @returns {Promise<string>} Absolute fixture root.
 */
async function createFixture(context, changes = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'planetenuhr-og-'));
  context.after(() => fs.rm(root, {recursive:true, force:true}));
  await fs.mkdir(path.join(root, 'config'));
  await fs.writeFile(path.join(root, 'source.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#183858"/><circle cx="900" cy="300" r="80" fill="#ffcc66"/></svg>');
  const config = {
    source:'source.svg',
    render:{width:1200, height:630, loadSystemFonts:false},
    outputs:[{format:'png', path:'preview.png'}, {format:'jpeg', path:'preview.jpg', quality:92}],
    ...changes
  };
  await fs.writeFile(path.join(root, 'config/og-image.config.json'), JSON.stringify(config));
  return root;
}

test('OG converter renders one SVG into matching PNG and JPEG outputs', async context => {
  const root = await createFixture(context);
  await buildOgImages(root);
  for (const [file, format] of [['preview.png', 'png'], ['preview.jpg', 'jpeg']]) {
    const metadata = await sharp(path.join(root, file)).metadata();
    assert.equal(metadata.format, format);
    assert.equal(metadata.width, 1200);
    assert.equal(metadata.height, 630);
  }
  const pixel = await sharp(path.join(root, 'preview.jpg')).extract({left:900, top:300, width:1, height:1}).raw().toBuffer();
  assert.ok(pixel[0] > 240 && pixel[1] > 180 && pixel[2] < 130, 'sun colour survives JPEG conversion');
});

test('OG converter supports a smaller configured size and JPEG quality boundaries', async context => {
  const root = await createFixture(context, {
    render:{width:600, height:315, loadSystemFonts:false},
    outputs:[{format:'jpg', path:'low.jpg', quality:-1}, {format:'jpeg', path:'high.jpg', quality:101}]
  });
  await buildOgImages(root);
  for (const file of ['low.jpg', 'high.jpg']) {
    const metadata = await sharp(path.join(root, file)).metadata();
    assert.equal(metadata.width, 600);
    assert.equal(metadata.height, 315);
  }
});

test('OG converter rejects incorrect aspect ratios before writing output', async context => {
  const root = await createFixture(context, {render:{width:1200, height:600, loadSystemFonts:false}});
  await assert.rejects(buildOgImages(root), /Unexpected OG image size/);
  await assert.rejects(fs.access(path.join(root, 'preview.jpg')), {code:'ENOENT'});
});

test('OG converter reports unsupported formats and missing source files', async context => {
  const unsupported = await createFixture(context, {outputs:[{format:'gif', path:'preview.gif'}]});
  await assert.rejects(buildOgImages(unsupported), /Unsupported OG image output format/);
  const missing = await createFixture(context, {source:'missing.svg'});
  await assert.rejects(buildOgImages(missing), {code:'ENOENT'});
});

test('OG metadata and publication use the configured 1200 by 630 JPEG', async () => {
  const root = path.resolve(__dirname, '..');
  const config = JSON.parse(await fs.readFile(path.join(root, 'config/og-image.config.json'), 'utf8'));
  assert.deepEqual(config.outputs, [{format:'jpeg', path:'image_og.jpg', quality:92}]);
  assert.equal(config.render.loadSystemFonts, false);
  for (const font of config.render.fontFiles) {
    await fs.access(path.join(root, font));
  }
  const metadata = await sharp(path.join(root, 'image_og.jpg')).metadata();
  assert.equal(metadata.format, 'jpeg');
  assert.equal(metadata.width, config.render.width);
  assert.equal(metadata.height, config.render.height);
  const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /property="og:image" content="https:\/\/marsrakete.github.io\/planetenuhr\/image_og.jpg"/);
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  const workflow = await fs.readFile(path.join(root, '.github/workflows/planetenuhr-pages.yml'), 'utf8');
  assert.match(workflow, /npm ci[\s\S]*npm run build[\s\S]*cp image_og.jpg "\$RUNNER_TEMP\/site\/image_og.jpg"/);
});

/** Verify the shared OG and book artwork. No arguments. @returns {Promise<void>} Completed checks. */
test('cover artwork uses all eight original SVG discs and both ring systems', async () => {
  const root = path.resolve(__dirname, '..');
  const config = require('../config/og-image.config.json');
  const svg = await readSourceSvg(root, config);
  const planets = [...svg.matchAll(/data-planet="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(planets.sort(), ['earth','jupiter','mars','mercury','neptune','saturn','uranus','venus']);
  assert.equal(svg.match(/data-body-disc/g).length, 8);
  assert.equal(svg.match(/class="body-ring"/g).length, 4);
  assert.match(svg, /data-earth-shadow="" display="none"/);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref), ref);
});

/** Check that broken layout slots fail before rendering. @param {object} context Fixture lifetime. @returns {Promise<void>} Completed checks. */
test('OG artwork rejects missing or repeated planet slots', async context => {
  const root = await createFixture(context);
  const config = {source:'source.svg', bodyTemplates:'planets.html'};
  const slot = '<g data-planet="mars" transform="translate(0 0)" data-radius="15"></g>';
  await fs.writeFile(path.join(root, config.bodyTemplates), '<template id="marsGlobeTemplate"><svg><circle data-body-disc cx="64" cy="64" r="55"/></svg></template>');
  await assert.rejects(readSourceSvg(root, config), /Expected eight planets/);
  await fs.writeFile(path.join(root, config.source), '<svg>' + slot + slot + '</svg>');
  await assert.rejects(readSourceSvg(root, config), /Invalid OG planet slot: mars/);
});
