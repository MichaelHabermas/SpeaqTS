// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
defaultConfig.resolver.assetExts.push('cjs');
// Adds support for `mjs` files
defaultConfig.resolver.sourceExts.push('mjs');

module.exports = defaultConfig;
