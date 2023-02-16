import { StyleSheet } from 'react-native';

import { centered, flexCentered } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color, spacing, font } = useTheme();

export default StyleSheet.create({
    banner_container: {
        width: '100%',
        height: '35%',
        marginTop: '5%',
    },
    banner_text: {
        position: 'relative',
        textAlign: 'center',
        fontSize: font.XL,
    },
    banner_text_container: {
        ...centered,
        width: '100%',
        height: '100%',
        marginTop: '5%',
    },
    blue_banner: {
        position: 'absolute',
        width: '100%',
        height: '80%',
        bottom: 0,
        shadowColor: color.black,
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.25,
        shadowRadius: 15,
        elevation: 5,
        overflow: 'visible',
    },
    game_over_info_container: {
        ...flexCentered,
        height: '80%',
    },
    game_over_text: {
        fontSize: font.L,
        marginVertical: spacing.M,
    },
    game_over_text_container: {
        ...flexCentered,
        height: '45%',
        width: '100%',
    },
});
