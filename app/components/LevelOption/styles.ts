import { StyleSheet } from 'react-native';

import { baseShadow, lockedOption, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    level_option_container: {
        borderRadius: baseUnit * 1.5,
        height: baseUnit * 15,
        width: baseUnit * 10.5,
    },
    level_option_not_selected_container: {
        backgroundColor: color.white,
    },
    level_option_selected_container: {
        ...baseShadow,
        backgroundColor: color.gold,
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
