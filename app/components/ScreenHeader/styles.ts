import { StyleSheet } from 'react-native';

import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    button_pos: {
        position: 'absolute',
    },
    header_text: {
        color: color.gold,
        fontSize: 60,
        lineHeight: 55,
        paddingTop: 40,
        textAlign: 'center',
        width: '80%',
    },
    left_button: {
        top: 0,
        left: 20,
    },
    right_button: {
        top: 0,
        right: 20,
    },
    screen_header_container: {
        alignItems: 'center',
        width: '100%',
        marginTop: -10,
    },
});
