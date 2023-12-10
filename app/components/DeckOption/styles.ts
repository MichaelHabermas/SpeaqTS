import { StyleSheet } from 'react-native';

import { baseContainer, baseShadow, lockedOption, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, font, baseUnit } = defaultTheme;

export default StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        width: '100%',
    },
    deck_container: {
        ...baseContainer,
        paddingHorizontal: 10,
    },
    deck_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: font.L,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    locked: {
        ...lockedOption,
    },
    not_selected_container: {
        backgroundColor: color.white,
    },
    selected_container: {
        ...baseShadow(),
        backgroundColor: color.gold,
    },
    small_text: {
        fontSize: 25,
    },
});
