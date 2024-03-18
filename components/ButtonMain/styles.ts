import { WINDOW_WIDTH } from '@/utils/constants';
import { StyleSheet } from 'react-native';
import { baseShadow, border, centered, transparentTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    button: {
        backgroundColor: color.yellow,
        borderRadius: baseUnit,
        width: WINDOW_WIDTH < 500 ? '70%' : '50%',
        ...baseShadow(), // Android
    },
    main_button: {
        // ...baseShadow(), // iOS
        ...centered,
        borderRadius: baseUnit / 2,
        width: '100%',
    },
    text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 2,
        paddingBottom: 4,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
