import { StyleSheet } from 'react-native';

import { baseShadow } from '../../styles/styles';

export default StyleSheet.create({
    nav_button_section_container: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        height: '20%',
        justifyContent: 'space-evenly',
    },
    nav_button_section_nav_button: {
        borderRadius: 50,
    },
    nav_button_section_nav_button_pos: {
        ...baseShadow(),
        height: 90,
        width: 90,
    },
});
