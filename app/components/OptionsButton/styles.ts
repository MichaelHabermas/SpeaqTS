import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    options_button_container: {
        ...centered,
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        width: 160,
    },
    options_button_selected_container: {
        position: 'absolute',
        backgroundColor: color.gold,
        shadowColor: color.black,
        shadowOffset: {
            width: 3,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    options_button_text: {
        color: color.light_blue,
        fontSize: 30,
        ...transparentTextShadow,
    },
});
