import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    streak_container: {
        alignSelf: 'center',
        backgroundColor: color.red,
        borderRadius: 40,
        marginVertical: 10, // remove
        paddingHorizontal: 30,
        paddingVertical: 5,
    },
    streak_text: {
        fontSize: 25,
        paddingBottom: 1,
        textAlign: 'center',
    },
});
