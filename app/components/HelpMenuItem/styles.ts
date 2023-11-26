import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    card: {
        height: '100%',
        marginRight: 10, // TODO: remove all margins
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 2,
        //     height: 2,
        // },
        // shadowOpacity: 0.2,
        // shadowRadius: 3,
        transform: [{ rotate: '10deg' }],
        width: '25%',
    },
    card_image: {
        ...fullSize,
        position: 'absolute',
        resizeMode: 'contain',
    },
    help_menu_item_container: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 150,
        justifyContent: 'space-between',
        width: '100%',
    },
    help_menu_item_text: {
        color: color.white,
        fontSize: 25,
    },
    text_container: {
        height: '100%',
        justifyContent: 'center',
        width: '70%',
    },
});
