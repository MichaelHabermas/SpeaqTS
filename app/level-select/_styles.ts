import { border } from '@/styles/styles';
import { getResponsiveHeight } from '@/utils/responsive';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    select_header: {
        gap: 20,
        height: getResponsiveHeight(25),
        justifyContent: 'space-evenly',
    },
    select_screen_container: {
        flex: 1,
        justifyContent: 'space-between',
    },
    selections: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
});
