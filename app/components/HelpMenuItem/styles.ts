import { StyleSheet } from 'react-native';

import { baseShadow } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

const { color, baseUnit } = defaultTheme;

const helpCardStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
    position: 'absolute',
    resizeMode: 'contain',
};

export default StyleSheet.create({
    card: {
        ...baseShadow(), // Why doesn't the Android shadow work here?
        height: baseUnit * 13,
        transform: [{ rotate: '10deg' }],
        width: baseUnit * 9,
    },
    card_image: helpCardStyle,
    help_menu_item_container: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
    help_menu_item_text: {
        color: color.white,
        fontSize: 25,
    },
    list_item: {
        paddingHorizontal: 25,
        paddingVertical: 5,
        width: '100%',
    },
    text_container: {
        justifyContent: 'center',
        width: '80%',
    },
});
