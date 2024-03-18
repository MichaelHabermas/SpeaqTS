// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const defaultConfig = getDefaultConfig(__dirname);
defaultConfig.resolver.assetExts.push('cjs');
// Adds support for `mjs` files
defaultConfig.resolver.sourceExts.push('mjs');
// For expo SQLite cache
defaultConfig.resolver.assetExts.push('db');

module.exports = withNativeWind(defaultConfig, { input: './global.css' });
