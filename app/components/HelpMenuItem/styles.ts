import { osName } from 'expo-device';
import { StyleSheet } from 'react-native';

import { baseShadow, fullSize, OS } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

export default StyleSheet.create({
    card: {
        ...(osName === OS.iOS ? baseShadow() : null),
        height: baseUnit * 13,
        transform: [{ rotate: '10deg' }],
        width: baseUnit * 9,
    },
    card_image: {
        ...fullSize,
        position: 'absolute',
        resizeMode: 'contain',
    },
    help_menu_item_container: {
        ...(osName === OS.Android ? baseShadow() : null), // not working?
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
