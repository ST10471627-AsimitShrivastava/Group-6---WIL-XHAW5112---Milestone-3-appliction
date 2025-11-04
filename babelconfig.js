module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        // remove any `plugins` that call `api.extendBabelPreset`
    };
};
