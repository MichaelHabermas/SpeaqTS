import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    icon: {
        ...fullSize,
    },
    nav_button_container: {
        borderRadius: 35,
    },
    nav_button_over_container: {
        height: 69,
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 2,
        //     height: 2,
        // },
        // shadowOpacity: 0.2,
        // shadowRadius: 3,
        width: 69,
    },
});
