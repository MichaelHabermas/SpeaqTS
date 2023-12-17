import { StyleSheet } from 'react-native';

import { baseShadow, StyleSheetTypes } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { baseUnit, color } = defaultTheme;

const socketOffset = (negative: boolean): StyleSheetTypes => ({
    top: baseUnit,
    transform: [{ rotate: `${negative ? '-' : ''}10deg` }],
    zIndex: 2,
});

export default StyleSheet.create({
    left_star_socket: {
        ...socketOffset(true),
        left: baseUnit * 2,
    },
    right_star_socket: {
        ...socketOffset(false),
        right: baseUnit * 2,
    },
    star: {
        // ...baseShadow(), // this is a problem? causes error
        backgroundColor: 'rgba(255, 255, 255, 0.25)', // for Android
        borderRadius: 35,
        position: 'absolute',
        shadowColor: color.white, // for iOS
        zIndex: 10,
    },
    star_socket: {
        position: 'relative',
        zIndex: 1,
    },
});
