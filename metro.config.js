// Expo's default config, plus a cache key that changes with the version, commit and day.
// Without it, Metro reuses a cached copy of the build info and the footer shows an old build.
const { getDefaultConfig } = require("expo/metro-config");
const { version, commit, builtAt } = require("./app.config.js")({ config: {} }).extra;

const config = getDefaultConfig(__dirname);
config.cacheVersion = [config.cacheVersion, version, commit, builtAt].filter(Boolean).join("-");

module.exports = config;
