module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Add any additional plugins here if needed
      // For example:
      // 'react-native-reanimated/plugin', // Uncomment if using react-native-reanimated
    ],
  };
};
