import { getTitleFontSize } from '@/styles/getTitleFontSize';
import { StyleSheet } from 'react-native';

import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    language_field: {
        width: '80%',
    },
    option_container: {
        alignItems: 'center',
    },
    option_text: {
        color: color.white,
        fontSize: getTitleFontSize(),
    },
});
