module.exports = function (api) {
    api.cache(true);
    return {
        presets: [
            'module:metro-react-native-babel-preset',
            '@babel/preset-typescript',
            'babel-preset-expo',
            [
                '@babel/preset-env',
                {
                    forceAllTransforms: true,
                    useBuiltIns: 'usage',
                    corejs: '3',
                    modules: false,
                    exclude: ['transform-typeof-symbol'],
                    targets: {
                        node: 'current',
                    },
                },
            ],
            [
                '@babel/preset-react',
                {
                    development: true,
                    useBuiltIns: true,
                    targets: { node: 'current' },
                },
            ],
        ],
        plugins: [
            '@babel/plugin-transform-runtime',
            'module:react-native-dotenv',
            '@babel/plugin-syntax-jsx',
            ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
            ['@babel/plugin-proposal-private-methods', { loose: true }],
            ['@babel/plugin-proposal-class-properties', { loose: true }],
        ],
    };
};
