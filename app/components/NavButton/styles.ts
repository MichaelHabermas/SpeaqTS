import { StyleSheet } from 'react-native';

import { baseShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

const { color } = defaultTheme;

const iconStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
};

export default StyleSheet.create({
    icon: iconStyle,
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
