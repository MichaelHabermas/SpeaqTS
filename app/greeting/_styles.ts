import { getResponsiveHeight } from '@/utils/responsive';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    bubblesContainer: {
        bottom: -100,
        height: getResponsiveHeight(60),
        justifyContent: 'space-evenly',
    },
    start_screen: {},
});
