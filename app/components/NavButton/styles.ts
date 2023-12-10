import { osName } from 'expo-device';
import { StyleSheet } from 'react-native';

import { baseShadow, fullSize, OS } from '../../styles/styles';

export default StyleSheet.create({
    icon: {
        ...fullSize,
    },
    nav_button_container: {
        ...(osName === OS.Android ? baseShadow() : null),
        borderRadius: 35,
    },
    nav_button_over_container: {
        ...(osName === OS.iOS ? baseShadow() : null),
        height: 69,
        width: 69,
    },
});
