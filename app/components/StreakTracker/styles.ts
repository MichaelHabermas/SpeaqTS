import { StyleSheet } from 'react-native';

import { centered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    streak_bubble: {
        alignSelf: 'center',
        backgroundColor: color.red,
        borderRadius: 40,
        paddingHorizontal: 30,
        paddingVertical: 5,
    },
    streak_container: {
        ...centered,
        alignSelf: 'center',
        paddingTop: 10,
        position: 'absolute',
    },
    streak_text: {
        fontSize: 25,
        paddingVertical: 5,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
