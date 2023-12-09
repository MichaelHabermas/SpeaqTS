import { StyleSheet, Dimensions } from 'react-native';

import { centered } from '../../styles/styles';
const { width } = Dimensions.get('window');

const imageWidth = width * 0.7; // Calculate 70% of the device width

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
        justifyContent: 'space-between',
    },
});
