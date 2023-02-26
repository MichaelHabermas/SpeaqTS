import { StyleSheet } from 'react-native';

import { centered } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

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
