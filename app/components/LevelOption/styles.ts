import { StyleSheet } from 'react-native';

import { baseShadow, lockedOption, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    container: {
        padding: 7,
    },
    level_option_card: {
        backgroundColor: color.white,
        borderRadius: baseUnit * 1.5,
        height: baseUnit * 15,
        width: baseUnit * 10.5,
    },
    level_option_selected_container: {
        ...baseShadow(), // issue with initial Android
        borderColor: color.gold,
        borderStyle: 'solid',
        borderWidth: 5,
    },
    level_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 6,
        textAlign: 'center',
        width: '100%',
    },
    locked: {
        ...lockedOption,
    },
    red_text: {
        color: color.red,
    },
});
