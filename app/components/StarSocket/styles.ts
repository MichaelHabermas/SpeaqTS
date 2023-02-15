import { StyleSheet } from 'react-native';

import { useTheme } from '../../styles/config/themes';

const { color, baseUnit } = useTheme();

export default StyleSheet.create({
    left_star_socket: {
        zIndex: 2,
        top: baseUnit,
        left: baseUnit * 2,
        transform: [{ rotate: '-10deg' }],
    },
    right_star_socket: {
        zIndex: 2,
        top: baseUnit,
        right: baseUnit * 2,
        transform: [{ rotate: '10deg' }],
    },
    star_socket_container: {},
    star_socket: {
        position: 'relative',
    },
    star: {
        zIndex: 4,
        position: 'absolute',
        shadowColor: color.black,
        shadowOffset: {
            width: 10,
            height: 10,
        },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 5,
        overflow: 'visible',
    },
});
