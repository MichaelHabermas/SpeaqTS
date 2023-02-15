import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color, baseUnit } = useTheme();

export default StyleSheet.create({
    button: {
        borderRadius: baseUnit * 2,
        padding: baseUnit,
        elevation: 2,
    },
    main_button: {
        ...centered,
        backgroundColor: color.gold,
        borderRadius: baseUnit,
        marginVertical: baseUnit,
        width: '80%',
        shadowColor: color.black,
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    text: {
        color: color.light_blue,
        fontSize: baseUnit * 5,
        paddingHorizontal: baseUnit * 4,
        ...transparentTextShadow,
    },
});
