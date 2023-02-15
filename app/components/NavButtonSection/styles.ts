import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    nav_button_section_container: {
        height: '20%',
        alignItems: 'flex-start',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
    nav_button_section_nav_button_pos: {
        height: 90,
        shadowOffset: {
            width: 3,
            height: 3,
        },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        width: 90,
    },
    nav_button_section_nav_button: {
        borderRadius: 50,
    },
});
