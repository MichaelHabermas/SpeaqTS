import { deviceSize } from '@/utils/responsive';
import { StyleSheet } from 'react-native';
import { centered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    club: {
        position: 'absolute',
    },
    menu_button_container: {
        ...centered,
    },
    selection_item: {
        color: color.white,
        fontSize: baseUnit * (deviceSize.isTablet ? 4.5 : 2.5),
    },
});
