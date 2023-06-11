import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/config/themes';

const { color } = defaultTheme;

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
        left: 20,
        top: 0,
    },
    right_button: {
        right: 20,
        top: 0,
    },
    screen_header_container: {
        alignItems: 'center',
        marginTop: -10,
        width: '100%',
    },
});
