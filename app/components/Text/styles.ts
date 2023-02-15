import { StyleSheet } from 'react-native';

import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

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
