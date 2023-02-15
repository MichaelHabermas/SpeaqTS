import { StyleSheet } from 'react-native';

import { centered } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    menu_button_container: {
        ...centered,
    },
    club: {
        position: 'absolute',
    },
    selection_item: {
        color: color.white,
        fontSize: 40,
    },
});
