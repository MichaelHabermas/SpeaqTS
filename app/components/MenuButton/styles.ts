import { StyleSheet } from 'react-native';

import { centered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

export default StyleSheet.create({
    club: {
        position: 'absolute',
    },
    menu_button_container: {
        ...centered,
    },
    selection_item: {
        color: color.white,
        fontSize: 40,
    },
});
