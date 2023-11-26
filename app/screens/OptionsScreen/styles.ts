import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    button_text: {
        ...centered,
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: 30,
    },
    options_screen: {
        alignItems: 'center',
        width: '100%',
    },
    options_screen_message: {
        color: color.white,
        fontSize: 60,
        lineHeight: 60,
        marginTop: 80, // TODO: remove all margins
        paddingTop: 20,
        textAlign: 'center',
    },
    options_screen_sub_message: {
        color: color.gold,
        fontSize: 19,
        marginBottom: 100, // TODO: remove all margins
        textAlign: 'center',
    },
});
