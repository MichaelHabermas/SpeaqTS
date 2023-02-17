import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color, baseUnit } = useTheme();

export default StyleSheet.create({
    button: {
        borderRadius: baseUnit * 2,
        elevation: 2,
        shadowColor: color.black,
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        width: '70%',
    },
    main_button: {
        ...centered,
        width: '100%',
        borderRadius: baseUnit,
        marginVertical: baseUnit,
    },
    text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: baseUnit * 5,
        paddingHorizontal: baseUnit * 4,
        paddingBottom: 3,
        textAlign: 'center',
    },
});
