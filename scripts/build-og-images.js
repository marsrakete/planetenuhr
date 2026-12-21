const fs = require("node:fs/promises");
const path = require("node:path");
const { Resvg } = require("@resvg/resvg-js");
const { parseFragment, serialize } = require("parse5");
const sharp = require("sharp");

const DEFAULT_RENDER_WIDTH = 1200;
const DEFAULT_RENDER_HEIGHT = 630;
const DEFAULT_JPEG_QUALITY = 92;
const DEFAULT_BACKGROUND = "rgba(255,255,255,0)";

/**
 * Returns the repository root directory for script-local file resolution.
 * @returns {string} Absolute repository root path.
 */
function getRootDir() {
  return path.resolve(__dirname, "..");
}

/**
 * Loads and parses the OG image build config.
 * @param {string} rootDir - Absolute repository root path.
 * @returns {Promise<object>} Parsed config object.
 */
async function readConfig(rootDir) {
  const configPath = path.join(rootDir, "config", "og-image.config.json");
  const rawConfig = await fs.readFile(configPath, "utf8");
  return JSON.parse(rawConfig);
}

/** Find a named attribute in a parsed element.
 * @param {object} element Parsed HTML or SVG node.
 * @param {string} name Attribute name.
 * @returns {string|undefined} Value, including empty boolean attributes.
 */
function attribute(element, name) {
  return element.attrs?.find(item => item.name === name)?.value;
}

/** Find a marked planet disc or a nested lighting layer.
 * @param {object} node Root of the SVG fragment.
 * @param {string} name Marker attribute.
 * @returns {object|undefined} First matching node.
 */
function findMarked(node, name) {
  if (attribute(node, name) !== undefined) return node;
  for (const child of node.childNodes || []) {
    const match = findMarked(child, name);
    if (match) return match;
  }
}

/** Fill the OG layout with the app's original planet layers, including rings outside the disc.
 * @param {string} layout SVG layout containing one slot per planet.
 * @param {string} templates Shared HTML body templates.
 * @returns {string} Standalone SVG used by the JPEG and book builds.
 */
function composePlanets(layout, templates) {
  const document = parseFragment(layout);
  const scene = document.childNodes.find(node => node.tagName === 'svg');
  const bodies = parseFragment(templates).childNodes.filter(node => node.tagName === 'template');
  const used = new Set();
  for (const slot of scene.childNodes) {
    const key = attribute(slot, 'data-planet');
    if (!key) continue;
    const template = bodies.find(node => attribute(node, 'id') === key + 'GlobeTemplate');
    const svg = template?.content.childNodes.find(node => node.tagName === 'svg');
    const radius = Number(attribute(slot, 'data-radius'));
    if (!svg || used.has(key) || !Number.isFinite(radius) || radius <= 0) {
      throw new Error('Invalid OG planet slot: ' + key);
    }
    used.add(key);
    const disc = findMarked(svg, 'data-body-disc');
    if (!disc) throw new Error('Missing planet disc: ' + key);
    const cx = Number(attribute(disc, 'cx'));
    const cy = Number(attribute(disc, 'cy'));
    const scale = radius / Number(attribute(disc, 'r'));
    if (!Number.isFinite(cx + cy + scale) || scale <= 0) throw new Error('Invalid planet geometry: ' + key);
    const shadow = findMarked(svg, 'data-earth-shadow');
    if (shadow) shadow.attrs.push({name:'display', value:'none'});
    const position = slot.attrs.find(item => item.name === 'transform');
    position.value += ' scale(' + scale + ') translate(' + (-cx) + ' ' + (-cy) + ')';
    slot.childNodes = svg.childNodes;
  }
  if (used.size !== 8) throw new Error('Expected eight planets in the OG layout');
  return serialize(document);
}

/** Load a standalone fixture or compose the production SVG from its layout and body templates.
 * @param {string} rootDir Absolute project root.
 * @param {object} config OG build configuration.
 * @returns {Promise<string>} Complete SVG markup.
 */
async function readSourceSvg(rootDir, config) {
  const layout = await fs.readFile(path.join(rootDir, config.source), 'utf8');
  if (!config.bodyTemplates) return layout;
  const templates = await fs.readFile(path.join(rootDir, config.bodyTemplates), 'utf8');
  return composePlanets(layout, templates);
}
/**
 * Builds normalized render settings from config defaults.
 * @param {object} config - Parsed OG image config.
 * @returns {{renderWidth: number, renderHeight: number, loadSystemFonts: boolean, background: string}} Render settings.
 */
function getRenderSettings(config) {
  let renderConfig = {};
  if (config.render && typeof config.render === "object") {
    renderConfig = config.render;
  }

  let renderWidth = Number(renderConfig.width);
  if (!renderWidth) {
    renderWidth = DEFAULT_RENDER_WIDTH;
  }

  let renderHeight = Number(renderConfig.height);
  if (!renderHeight) {
    renderHeight = DEFAULT_RENDER_HEIGHT;
  }

  let loadSystemFonts = true;
  if (renderConfig.loadSystemFonts === false) {
    loadSystemFonts = false;
  }

  let background = renderConfig.background;
  if (!background) {
    background = DEFAULT_BACKGROUND;
  }

  return {
    renderWidth,
    renderHeight,
    loadSystemFonts,
    background,
  };
}

/**
 * Renders the configured SVG to a PNG buffer.
 * @param {string} svg - SVG markup text.
 * @param {{renderWidth: number, loadSystemFonts: boolean, background: string}} renderSettings - Normalized render settings.
 * @param {string[]} fontFiles - Absolute local font paths.
 * @returns {Buffer} Rendered PNG bytes.
 */
function renderSvgToPng(svg, renderSettings, fontFiles) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: renderSettings.renderWidth },
    font: { loadSystemFonts: renderSettings.loadSystemFonts, fontFiles },
    background: renderSettings.background,
  });
  return resvg.render().asPng();
}

/**
 * Verifies that the rendered PNG matches the configured OG image size.
 * @param {Buffer} pngBuffer - Rendered PNG bytes.
 * @param {{renderWidth: number, renderHeight: number}} renderSettings - Expected dimensions.
 * @returns {Promise<void>} Resolves when the size is correct.
 */
async function assertRenderedSize(pngBuffer, renderSettings) {
  const metadata = await sharp(pngBuffer).metadata();
  if (metadata.width !== renderSettings.renderWidth || metadata.height !== renderSettings.renderHeight) {
    throw new Error(
      `Unexpected OG image size: got ${metadata.width}x${metadata.height}, expected ${renderSettings.renderWidth}x${renderSettings.renderHeight}`,
    );
  }
}

/**
 * Normalizes one configured JPEG quality value to Sharp's supported range.
 * @param {object} output - One output entry from the config.
 * @returns {number} JPEG quality from 1 to 100.
 */
function getJpegQuality(output) {
  const quality = Number(output.quality) || DEFAULT_JPEG_QUALITY;
  return Math.max(1, Math.min(100, quality));
}

/**
 * Writes one configured output file in the requested format.
 * @param {string} rootDir - Absolute repository root path.
 * @param {object} output - One output entry from the config.
 * @param {Buffer} pngBuffer - Canonical PNG render buffer.
 * @returns {Promise<void>} Resolves after the file was written.
 */
async function writeOutputFile(rootDir, output, pngBuffer) {
  const targetPath = path.join(rootDir, output.path);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });

  if (output.format === "png") {
    await fs.writeFile(targetPath, pngBuffer);
    return;
  }

  if (output.format === "jpeg" || output.format === "jpg") {
    const quality = getJpegQuality(output);
    const jpegBuffer = await sharp(pngBuffer)
      .flatten({ background: "#f3f8ff" })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
    await fs.writeFile(targetPath, jpegBuffer);
    return;
  }

  throw new Error(`Unsupported OG image output format: ${output.format}`);
}

/**
 * Returns the configured output list in array form.
 * @param {object} config - Parsed OG image config.
 * @returns {object[]} Output definitions from the config.
 */
function getOutputs(config) {
  if (!Array.isArray(config.outputs)) {
    return [];
  }
  return config.outputs;
}

/**
 * Builds OG images from a repository-local config, using the Threadline rendering procedure.
 * @param {string} [rootDir] - Absolute repository root, defaults to this project.
 * @returns {Promise<void>} Resolves when all validated output files were written.
 */
async function buildOgImages(rootDir = getRootDir()) {
  const config = await readConfig(rootDir);
  const svg = await readSourceSvg(rootDir, config);
  const renderSettings = getRenderSettings(config);
  let fontFiles = [];
  if (config.render && Array.isArray(config.render.fontFiles)) {
    fontFiles = config.render.fontFiles.map(file => path.join(rootDir, file));
  }
  const pngBuffer = renderSvgToPng(svg, renderSettings, fontFiles);

  await assertRenderedSize(pngBuffer, renderSettings);

  if (config.svgOutput) {
    await fs.writeFile(path.join(rootDir, config.svgOutput), svg, "utf8");
  }
  const outputs = getOutputs(config);
  for (const output of outputs) {
    await writeOutputFile(rootDir, output, pngBuffer);
  }

  process.stdout.write(`Built OG images from ${config.source}\n`);
}

/**
 * Reports a failed build and sets the process error code.
 * @param {Error} error - Error from the asynchronous build.
 * @returns {void} Does not return a value.
 */
function handleBuildError(error) {
  console.error(error);
  process.exitCode = 1;
}

module.exports = { buildOgImages, readSourceSvg };

if (require.main === module) {
  buildOgImages().catch(handleBuildError);
}
