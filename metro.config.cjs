// Learn more https://docs.expo.io/guides/customizing-metro
/**
What metro.config.cjs is for:
Metro is the JavaScript bundler used by React Native and Expo. This configuration file customizes how Metro handles different file types and assets in your project.

Your specific configuration does three things:
.cjs files as assets (line 6): Allows Metro to treat .cjs (CommonJS) files as assets rather than trying to bundle them as JavaScript modules.
.mjs files as source (line 8): Enables support for .mjs (ES modules) files as source code that Metro should bundle.
.db files as assets (line 10): Allows Metro to include .db (SQLite database) files as assets in your bundle.

Do you need this file?
YES, you definitely need this file for the following reasons:
SQLite Database Support: Your project uses expo-sqlite and has a database file at src/assets/database/localSpeaqDb.db. Without the .db asset extension, Metro won't properly handle this database file.
Web Platform Support: Your app.json explicitly specifies "bundler": "metro" for web builds (line 93), so Metro configuration is essential for web deployment.
Expo Router: You're using expo-router which relies on Metro for file-based routing.

What happens if you remove it?
Your SQLite database file (localSpeaqDb.db) won't be properly bundled
The app might fail to load database assets
Web builds could break
Any .mjs or .cjs files you might add later won't be handled correctly

Recommendation:
Keep the file as-is. It's properly configured for your project's needs and removing it would likely break your app's database functionality and web builds.
 */

const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

defaultConfig.resolver.assetExts.push('cjs');
// Adds support for `mjs` files
defaultConfig.resolver.sourceExts.push('mjs');
// For expo SQLite cache
defaultConfig.resolver.assetExts.push('db');

module.exports = defaultConfig;
