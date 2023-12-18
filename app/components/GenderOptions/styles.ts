import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

const { color, font } = defaultTheme;

export const genderHelp: imageStyleProps = {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
};

export default StyleSheet.create({
    gender_help: genderHelp,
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
