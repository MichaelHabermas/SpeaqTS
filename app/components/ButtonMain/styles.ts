import { StyleSheet } from 'react-native';

import { baseShadow, centered, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    button: {
        ...baseShadow(),
        borderRadius: baseUnit * 2,
        width: '70%',
    },
    main_button: {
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
