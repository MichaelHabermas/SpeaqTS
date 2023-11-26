import { StyleSheet } from 'react-native';

import { centered, flexCentered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, spacing, font } = defaultTheme;

export default StyleSheet.create({
    banner_container: {
        height: '35%',
        marginTop: '5%', // TODO: remove all margins
        width: '100%',
    },
    banner_text: {
        fontSize: font.XL,
        position: 'relative',
        textAlign: 'center',
    },
    banner_text_container: {
        ...centered,
        height: '100%',
        marginTop: '5%', // TODO: remove all margins
        width: '100%',
    },
    blue_banner: {
        bottom: 0,
        height: '80%',
        overflow: 'visible',
        position: 'absolute',
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 0,
        //     height: 0,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 15,
        width: '100%',
    },
    game_over_info_container: {
        ...flexCentered,
        height: '80%',
    },
    game_over_text: {
        fontSize: font.L,
        marginVertical: spacing.M, // TODO: remove all margins
    },
    game_over_text_container: {
        ...flexCentered,
        height: '45%',
        width: '100%',
    },
});
