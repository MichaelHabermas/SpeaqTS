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
    message: {
        color: color.white,
        fontSize: 50,
        lineHeight: 60,
        marginBottom: 20, // TODO: remove all margins
        marginTop: 30, // TODO: remove all margins
        paddingTop: 20,
        textAlign: 'center',
        width: '90%',
    },
    options_screen: {
        alignItems: 'center',
        width: '100%',
    },
    sub_message: {
        color: color.gold,
        fontSize: 19,
        marginBottom: 70, // TODO: remove all margins
        textAlign: 'center',
        width: '90%',
    },
});
