import { osName } from 'expo-device';
import { StyleSheet } from 'react-native';

import { baseShadow, centered, OS, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    button: {
        ...(osName === OS.Android ? baseShadow() : null),
        borderRadius: baseUnit * 2,
        width: '70%',
    },
    main_button: {
        ...(osName === OS.iOS ? baseShadow() : null),
        ...centered,
        borderRadius: baseUnit,
        width: '100%',
    },
    text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 5,
        paddingBottom: 2,
        paddingHorizontal: baseUnit * 4,
        textAlign: 'center',
    },
});
