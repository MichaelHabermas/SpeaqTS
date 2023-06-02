// module.exports = function (api) {
//     api.cache(true);
//     return {
//         presets: [
//             'module:metro-react-native-babel-preset',
//             '@babel/preset-typescript',
//             'babel-preset-expo',
//             [
//                 '@babel/preset-env',
//                 {
//                     forceAllTransforms: true,
//                     useBuiltIns: 'usage',
//                     corejs: '3',
//                     loose: false,
//                     modules: false,
//                     exclude: ['transform-typeof-symbol'],
//                     targets: {
//                         node: 'current',
//                     },
//                 },
//             ],
//             [
//                 '@babel/preset-react',
//                 {
//                     development: true,
//                     useBuiltIns: true,
//                     targets: { node: 'current' },
//                 },
//             ],
//         ],
//         plugins: [
//             '@babel/plugin-transform-runtime',
//             'module:react-native-dotenv',
//             '@babel/plugin-syntax-jsx',
//         ],
//     };
// };

module.exports = function(api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            ['module:react-native-dotenv', {
                moduleName: '@env',
                path: '.env',
                blacklist: null,
                whitelist: null,
                safe: false,
                allowUndefined: true
            }]
        ]
    };
};
