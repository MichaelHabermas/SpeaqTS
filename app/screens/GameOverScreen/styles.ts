import { StyleSheet } from 'react-native';

import { centered, flexCentered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

const { spacing, font } = defaultTheme;

const blueBannerStyle: imageStyleProps = {
    // ...baseShadow(),
    bottom: 0,
    height: '80%',
    position: 'absolute',
    width: '100%',
};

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
    blue_banner: blueBannerStyle,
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
