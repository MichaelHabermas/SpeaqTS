import { StyleSheet } from 'react-native';

import { baseShadow, centered, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    options_button_container: {
        ...centered,
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        width: 160,
    },
    options_button_selected_container: {
        ...baseShadow(),
        backgroundColor: color.gold,
    },
    options_button_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: 30,
    },
});
