import { StyleSheet } from 'react-native';

import { transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

// TODO: use "gap" instead of "margin" for spacing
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
        backgroundColor: color.gold,
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 4,
        //     height: 4,
        // },
        // shadowOpacity: 0.2,
        // shadowRadius: baseUnit / 2,
    },
    level_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 6,
        textAlign: 'center',
        width: '100%',
    },
    locked: { // TODO: fix me
        backgroundColor: color.black,
    },
    red_text: {
        color: color.red,
    },
});
