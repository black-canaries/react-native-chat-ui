const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Watch the parent directory (the actual package source)
config.watchFolders = [path.resolve(__dirname, '..')];

// Resolve modules from both example and parent
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(__dirname, '..', 'node_modules'),
];

module.exports = withNativeWind(config, { input: './global.css' });
