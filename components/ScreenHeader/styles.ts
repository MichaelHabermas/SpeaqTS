import { maxNavBtnSize } from '@/components/NavButton/styles';
import { border } from '@/styles/styles';
import { getResponsiveWidth } from '@/utils/responsive';
import { StyleSheet } from 'react-native';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

const headerWidth = getResponsiveWidth(100) - 40;
const labelContainerWidth = headerWidth - maxNavBtnSize * 2;

export default StyleSheet.create({
    button_pos: {},
    header_text: {
        ...border,
        color: color.gold,
        fontSize: 45,
        lineHeight: 40,
        minHeight: maxNavBtnSize,
        paddingTop: 15,
        width: labelContainerWidth,
    },
    nav_btn_container: {
        ...border,
        height: '100%',
        width: maxNavBtnSize,
    },
    screen_header_container: {
        ...border,
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: headerWidth,
    },
});
