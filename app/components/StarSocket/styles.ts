import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    left_star_socket: {
        left: baseUnit * 2,
        top: baseUnit,
        transform: [{ rotate: '-10deg' }],
        zIndex: 2,
    },
    right_star_socket: {
        right: baseUnit * 2,
        top: baseUnit,
        transform: [{ rotate: '10deg' }],
        zIndex: 2,
    },
    star: {
        overflow: 'visible',
        position: 'absolute',
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 10,
        //     height: 10,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 5,
        zIndex: 4,
    },
    star_socket: {
        position: 'relative',
    },
    star_socket_container: {},
});
