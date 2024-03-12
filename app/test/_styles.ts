import { StyleSheet } from 'react-native';
import { border, centered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    button: {
        backgroundColor: color.yellow,
        borderRadius: baseUnit,
        height: 30,
        width: 200,
    },
    main_button: {
        ...centered,
        borderRadius: baseUnit,
        width: '100%',
    },
    test_container: {
        gap: 10,
        marginTop: 100,
    },
    test_screen: {
        // ...border(),
    },
    text: {
        fontSize: baseUnit * 3,
        paddingBottom: 1,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
    },
});
