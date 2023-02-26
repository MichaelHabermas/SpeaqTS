import { StyleSheet } from 'react-native';

import { transparentTextShadow } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color, baseUnit } = useTheme();

export default StyleSheet.create({
    level_option_container: {
        borderRadius: baseUnit * 1.5,
        height: baseUnit * 15,
        marginBottom: baseUnit,
        marginRight: baseUnit,
        width: baseUnit * 10.5,
    },
    level_option_not_selected_container: {
        backgroundColor: color.white,
    },
    level_option_selected_container: {
        backgroundColor: color.gold,
        position: 'absolute',
        shadowColor: color.black,
        shadowOffset: {
            width: 4,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: baseUnit / 2,
    },
    level_option_text: {
        color: color.light_blue,
        fontSize: baseUnit * 6,
        textAlign: 'center',
        ...transparentTextShadow,
        width: '100%',
    },
    red_text: {
        color: color.red,
    },
});
