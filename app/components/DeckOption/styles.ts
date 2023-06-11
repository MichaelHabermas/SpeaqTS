import { StyleSheet } from 'react-native';

import { baseContainer, transparentTextShadow } from '../../styles/config/styles';
import { defaultTheme } from '../../styles/config/themes';

const { color, font, baseUnit } = defaultTheme;

export default StyleSheet.create({
    container: {
        ...baseContainer,
    },
    deck_option_text: {
        color: color.light_blue,
        fontSize: font.L,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
        ...transparentTextShadow,
    },
    not_selected_container: {
        backgroundColor: color.white,
    },
    selected_container: {
        backgroundColor: color.gold,
        position: 'absolute',
        shadowColor: color.black,
        shadowOffset: {
            width: 4,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
});
