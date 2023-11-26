import { StyleSheet } from 'react-native';

import { baseShadow, centered, transparentTextShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    button: {
        ...baseShadow,
        borderRadius: baseUnit * 2,
        width: '70%',
    },
    main_button: {
        ...centered,
        borderRadius: baseUnit,
        marginVertical: baseUnit, // TODO: remove all margins
        width: '100%',
    },
    text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 5,
        paddingBottom: 3,
        paddingHorizontal: baseUnit * 4,
        textAlign: 'center',
    },
});
