import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/config/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    base_text: {
        color: color.white,
        textShadowColor: 'rgba(0, 0, 0, 0.25)',
        textShadowOffset: {
            width: 2,
            height: 2,
        },
        textShadowRadius: 8,
    },
});
