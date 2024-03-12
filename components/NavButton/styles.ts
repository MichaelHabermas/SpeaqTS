import { getResponsiveWidth } from '@/utils/responsive';
import { StyleSheet } from 'react-native';
import { baseShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { color } = defaultTheme;
const MIN_NAV_BTN_SIZE = 50;
const MAX_NAV_BTN_SIZE = 80;

const iconStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
};

const getMaxNavBtnSize = (): number => {
    const fifthWidth = getResponsiveWidth(16);
    if (fifthWidth < MIN_NAV_BTN_SIZE) {
        return MIN_NAV_BTN_SIZE;
    }
    if (fifthWidth > MAX_NAV_BTN_SIZE) {
        return MAX_NAV_BTN_SIZE;
    }
    return fifthWidth;
};
export const maxNavBtnSize = getMaxNavBtnSize();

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
