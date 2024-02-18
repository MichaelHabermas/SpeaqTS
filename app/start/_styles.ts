import { StyleSheet } from 'react-native';
import { border, centered } from '@/styles/styles';
import { WINDOW_WIDTH } from '@/utils/constants';

const imageWidth = WINDOW_WIDTH * 0.85; // Calculate 70% of the device width

export default StyleSheet.create({
    container: {
        ...centered,
        gap: 80,
        height: '90%',
    },
    logo: {
        height: imageWidth / 1.7, // Calculate height based on width and aspect ratio
        resizeMode: 'contain',
        width: imageWidth,
    },
    start_screen: {
        ...border,
        // justifyContent: 'space-between',
    },
});
