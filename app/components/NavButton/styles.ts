import { osName } from 'expo-device';
import { StyleSheet } from 'react-native';

import { baseShadow, fullSize, OS } from '../../styles/styles';

export default StyleSheet.create({
    icon: {
        ...fullSize,
    },
    nav_button_container: {
        ...baseShadow(), // Android
        borderRadius: 35,
    },
    nav_button_over_container: {
        ...baseShadow(), // iOS
        height: 69,
        width: 69,
    },
});
