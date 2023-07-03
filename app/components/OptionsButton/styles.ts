import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/styles';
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
        backgroundColor: color.gold,
        position: 'absolute',
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 3,
        //     height: 3,
        // },
        // shadowOpacity: 0.2,
        // shadowRadius: 3,
    },
    options_button_text: {
        color: color.light_blue,
        fontSize: 30,
        ...transparentTextShadow,
    },
});
