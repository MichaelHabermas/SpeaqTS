import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, font } = defaultTheme;

export default StyleSheet.create({
    gender_help: {
        ...fullSize,
        resizeMode: 'contain',
    },
    gender_info_button: {
        backgroundColor: color.gold,
        borderRadius: 13,
        height: 26,
        position: 'absolute',
        right: -20,
        top: -5,
        width: 26,
    },
    option_container: {
        alignItems: 'center',
    },
    option_text: {
        color: color.white,
        fontSize: font.L,
    },
});
