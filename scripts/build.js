#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { getIcsFreshnessState } = require("./check-ics-freshness");
const { checkVersion } = require("./check-version");

/**
 * Returns the repository root based on the current working directory.
 * @returns {string} Absolute path to the repository root.
 */
function getRepositoryRoot() {
  return process.cwd();
}

/**
 * Returns the list of static project files that must exist for a valid build.
 * @returns {string[]} Repository-relative file paths that are required.
 */
function getRequiredFiles() {
  return [
    "index.html",
    "js/data/voyager-trajectories.js",
    "js/data/pioneer-trajectories.js",
    "js/data/new-horizons-trajectories.js",
    "js/data/escapade-trajectories.js",
    "assets/images/arrokoth-iau.jpg",
    "assets/images/pioneer-plaque.jpg",
    "js/cards/space-mission-flybys.js",
    "js/shared/spacecraft-visuals.js",
    "assets/images/spacecraft.svg",
    "templates/rocket-launches.html",
    "templates/celestial-bodies.html",
    "css/cards/rocket-launches.css",
    "js/cards/rocket-launches.js",
    "js/data/rocket-launches-copy.js",
    "js/services/rocket-launch-feed.js",
    "assets/rocket-launches/world-map.svg",
    "assets/rocket-launches/week.json",
    "js/cards/space-mission-camera.js",
    "js/cards/space-mission-3d.js",
    "css/cards/space-mission-3d.css",
    "scripts/milky-way.test.js",
    "scripts/planetary-dance-model.test.js",
    "scripts/planetary-dances-card.test.js",
    "js/core/app.js",
    "js/data/card-sizes-config.js",
    "js/data/milky-way-config.js",
    "js/cards/milky-way.js",
    "css/cards/milky-way.css",
    "css/shared/galactic-band.css",
    "assets/images/milky-way-arms-updated.jpg",
    "js/core/card-sizes.js",
    "js/core/card-help.js",
    "js/core/card-navigation.js",
    "js/core/dashboard-topics.js",
    "js/data/dashboard-topics-config.js",
    "css/shared/dashboard-topics.css",
    "js/core/dashboard-context.js",
    "js/core/dashboard-errors.js",
    "js/core/dashboard-refresh.js",
    "js/core/date-location-controls.js",
    "js/cards/solar-system.js",
    "js/cards/planetary-dances.js",
    "js/cards/earth-moon.js",
    "js/core/dashboard-layout.js",
    "js/core/date-time.js",
    "js/models/astronomy-coordinates.js",
    "js/data/planet-elements-config.js",
    "js/models/planet-model.js",
    "js/data/planetary-dances-config.js",
    "js/models/planetary-dance-model.js",
    "js/data/three-body-config.js",
    "js/models/three-body-model.js",
    "js/cards/three-body-card.js",
    "templates/three-body.html",
    "css/cards/three-body.css",
    "js/models/moon-model.js",
    "js/models/solar-visibility-model.js",
    "js/models/eclipse-model.js",
    "js/models/eclipse-location-model.js",
    "js/core/observation-format.js",
    "version.json",
    "js/core/app-updates.js",
    "css/shared/app-updates.css",
    "css/base/styles.css",
    "css/cards/planetary-dances.css",
    "css/cards/astronomy-explorer.css",
    "js/data/astronomy-explorer-config.js",
    "js/models/astronomy-explorer-model.js",
    "js/models/conjunction-model.js",
    "js/cards/conjunctions.js",
    "css/cards/conjunctions.css",
    "css/cards/retrograde.css",
    "js/cards/meteor-streams.js",
    "js/cards/constellation-month.js",
    "js/cards/constellation-year.js",
    "js/shared/constellation-details.js",
    "js/shared/constellation-illustrations.js",
    "js/data/constellation-illustrations-config.js",
    "css/shared/constellation-illustrations.css",
    "assets/constellations/README.md",
    "assets/constellations/LICENSE-Free-Art-1.3.html",
    "css/shared/constellation-details.css",
    "js/data/constellation-visibility-config.js",
    "js/models/constellation-visibility-model.js",
    "js/cards/constellation-visibility.js",
    "css/cards/constellation-visibility.css",
    "js/cards/seasons.js",
    "js/models/retrograde-model.js",
    "js/cards/retrograde.js",
    "js/models/inner-planets-model.js",
    "js/cards/inner-planets.js",
    "js/data/barycenter-config.js",
    "js/models/barycenter-model.js",
    "js/cards/barycenter.js",
    "js/models/lagrange-model.js",
    "js/cards/lagrange.js",
    "js/models/analemma-model.js",
    "js/cards/analemma.js",
    "js/models/exoplanets-model.js",
    "js/cards/exoplanets.js",
    "js/models/satellites-model.js",
    "js/cards/satellites.js",
    "js/models/small-bodies-model.js",
    "js/cards/small-bodies.js",
    "js/models/spacecraft-model.js",
    "js/cards/spacecraft.js",
    "js/data/aurora-data-config.js",
    "js/services/aurora-data.js",
    "js/cards/aurora-card.js",
    "js/services/bsky-feed-data.js",
    "js/cards/bsky-feed-card.js",
    "js/models/calendar-model.js",
    "js/cards/calendar.js",
    "js/data/daily-highlights-config.js",
    "js/models/daily-highlights-model.js",
    "js/cards/daily-highlights.js",
    "css/cards/daily-highlights.css",
    "js/shared/daily-highlight-graphics.js",
    "css/shared/daily-highlight-graphics.css",
    "js/shared/direction-compass.js",
    "css/shared/direction-compass.css",
    "js/data/voyager-data.js",
    "js/cards/astronomy-explorer.js",
    "js/data/mnemonics-config.js",
    "js/cards/sky-knowledge.js",
    "js/data/sky-knowledge-graphics-config.js",
    "js/shared/sky-knowledge-graphics.js",
    "js/data/lunar-knowledge-config.js",
    "js/data/lunar-knowledge-texts.js",
    "js/shared/lunar-knowledge.js",
    "js/data/moon-farside-features.json",
    "scripts/build-moon-farside.cjs",
    "css/cards/sky-knowledge.css",
    "js/shared/diagram-details.js",
    "css/shared/diagram-details.css",
    "js/shared/earth-moon-visuals.js",
    "css/shared/earth-moon-visuals.css",
    "js/data/celestial-bodies-config.js",
    "js/shared/celestial-bodies.js",
    "css/shared/celestial-bodies.css",
    "js/shared/solar-system-labels.js",
    "js/data/solar-system-config.js",
    "js/shared/meteor-labels.js",
    "css/shared/meteor-labels.css",
    "js/data/idefix-config.js",
    "js/data/idefix-ephemeris.js",
    "js/models/idefix-model.js",
    "js/cards/idefix.js",
    "js/data/space-missions.js",
    "js/data/space-mission-trajectories.js",
    "js/cards/space-missions.js",
    "js/cards/space-mission-animation.js",
    "js/data/fictional-missions.js",
    "js/data/fictional-mission-copy.js",
    "js/models/fictional-missions-model.js",
    "js/cards/fictional-mission-graphics.js",
    "js/cards/fictional-missions.js",
    "css/cards/fictional-missions.css",
    "templates/fictional-missions.html",
    "assets/fictional-missions/scenes.svg",
    "css/cards/idefix.css",
    "js/data/translations.js",
    "js/data/card-help-config.js",
    "js/data/calendar-events.js",
    "js/data/phenomena-config.js",
    "js/data/constellation-descriptions.js",
    "js/data/small-bodies-config.js",
    "js/data/bsky-feed-config.js",
    "js/data/external-content-config.js",
    "js/services/external-content-preferences.js",
    "js/cards/external-content-consent.js",
    "site.webmanifest",
    "favicon.svg",
    "image_og.jpg",
    "templates/planetenuhr-og.svg",
    "assets/images/planetenuhr-og.svg",
    "config/og-image.config.json",
    "scripts/build-og-images.js"
  ];
}

/**
 * Returns whether a required file exists in the repository.
 * @param {string} repositoryRoot - Absolute repository root path.
 * @param {string} relativeFilePath - Repository-relative file path to check.
 * @returns {boolean} True when the file exists and is a file.
 */
function isExistingFile(repositoryRoot, relativeFilePath) {
  const fullPath = path.join(repositoryRoot, relativeFilePath);

  try {
    return fs.statSync(fullPath).isFile();
  } catch (error) {
    return false;
  }
}

/**
 * Collects missing required project files.
 * @param {string} repositoryRoot - Absolute repository root path.
 * @param {string[]} requiredFiles - Repository-relative file paths that must exist.
 * @returns {string[]} Missing repository-relative file paths.
 */
function collectMissingFiles(repositoryRoot, requiredFiles) {
  const missingFiles = [];

  for (const relativeFilePath of requiredFiles) {
    if (!isExistingFile(repositoryRoot, relativeFilePath)) {
      missingFiles.push(relativeFilePath);
    }
  }

  return missingFiles;
}

/**
 * Prints a human-readable build summary and sets the proper exit code.
 * @param {string[]} missingFiles - Missing repository-relative file paths.
 * @param {{missingFiles:string[], staleFiles:string[]}} icsState Current ICS freshness state.
 * @returns {void} No return value.
 */
function finishBuild(missingFiles, icsState) {
  if (
    missingFiles.length === 0
    && icsState.missingFiles.length === 0
    && icsState.staleFiles.length === 0
  ) {
    console.log("Build validation passed. Required static files are present, ICS files are up to date and encoding was checked in prebuild.");
    return;
  }

  console.error("Build validation failed.");

  if (missingFiles.length > 0) {
    console.error("Missing required files:");
    for (const relativeFilePath of missingFiles) {
      console.error("- " + relativeFilePath);
    }
  }

  if (icsState.missingFiles.length > 0) {
    console.error("Missing generated ICS files:");
    icsState.missingFiles.forEach(filePath => {
      console.error("- " + filePath);
    });
  }

  if (icsState.staleFiles.length > 0) {
    console.error("Outdated ICS files:");
    icsState.staleFiles.forEach(filePath => {
      console.error("- " + filePath);
    });
  }

  if (icsState.missingFiles.length > 0 || icsState.staleFiles.length > 0) {
    console.error("Run `npm run build:ics` after calendar changes.");
  }

  process.exitCode = 1;
}

/**
 * Runs the static-site build validation for this repository.
 * @returns {void} No return value.
 */
function main() {
  const repositoryRoot = getRepositoryRoot();
  const requiredFiles = getRequiredFiles();
  const missingFiles = collectMissingFiles(repositoryRoot, requiredFiles);
  const icsState = getIcsFreshnessState(repositoryRoot);
  const versionErrors = checkVersion(repositoryRoot);
  if (versionErrors.length) {
    versionErrors.forEach(error => console.error(error));
    process.exitCode = 1;
    return;
  }
  finishBuild(missingFiles, icsState);
}

main();
