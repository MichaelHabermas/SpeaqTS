import { StyleSheet } from 'react-native';

import { baseShadow, fullSize } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    icon: {
        ...fullSize,
    },
    nav_button_container: {
        ...baseShadow(), // Android
        backgroundColor: color.paris_daisy_yellow,
        borderRadius: 35,
    },
    nav_button_over_container: {
        ...baseShadow(), // iOS
        height: 69,
        width: 69,
    },
});
