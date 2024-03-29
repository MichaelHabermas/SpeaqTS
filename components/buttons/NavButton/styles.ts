import { StyleSheet } from 'react-native';
import { baseShadow, maxNavBtnSize } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { color } = defaultTheme;

const iconStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
};

export default StyleSheet.create({
    icon: iconStyle,
    nav_button_container: {
        ...baseShadow(), // Android
        backgroundColor: color.yellow,
        borderRadius: 100,
    },
    nav_button_over_container: {
        ...baseShadow(), // iOS
        borderRadius: 100,
        height: maxNavBtnSize,
        width: maxNavBtnSize,
    },
});
