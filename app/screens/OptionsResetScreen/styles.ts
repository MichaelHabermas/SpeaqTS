import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    options_screen: {
        alignItems: 'center',
        width: '100%',
    },
    message: {
        color: color.white,
        fontSize: 50,
        lineHeight: 60,
        marginTop: 30,
        marginBottom: 20,
        paddingTop: 20,
        textAlign: 'center',
        width: '90%',
    },
    button_text: {
        ...centered,
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: 30,
    },
    sub_message: {
        color: color.gold,
        fontSize: 19,
        marginBottom: 70,
        textAlign: 'center',
        width: '90%',
    },
});
