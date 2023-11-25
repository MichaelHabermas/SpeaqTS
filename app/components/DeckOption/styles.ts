import { StyleSheet } from 'react-native';

import { baseContainer, lockedOption, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, font, baseUnit } = defaultTheme;

export default StyleSheet.create({
    container: {
        ...baseContainer,
        paddingHorizontal: 10,
    },
    deck_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: font.L,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
    },
    locked: {
        ...lockedOption,
    },
    not_selected_container: {
        backgroundColor: color.white,
    },
    selected_container: {
        backgroundColor: color.gold,
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 4,
        //     height: 4,
        // },
        // shadowOpacity: 0.2,
        // shadowRadius: 5,
    },
    small_text: {
        fontSize: 25,
    }
});
