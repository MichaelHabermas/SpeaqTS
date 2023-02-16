import { StyleSheet } from 'react-native';

import { centered, flexCentered, fullSize } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color, baseUnit, font } = useTheme();

export default StyleSheet.create({
    button: {
        borderRadius: baseUnit * 2,
        padding: baseUnit,
        elevation: 2,
    },
    button_close: {
        backgroundColor: color.dodger_blue,
    },
    centered_view: {
        ...flexCentered,
        marginTop: 22,
    },
    modal_view: {
        margin: baseUnit * 2,
        backgroundColor: color.gorse,
        borderRadius: baseUnit * 2,
        padding: 15,
        alignItems: 'center',
        shadowColor: color.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modal_text: {
        marginBottom: baseUnit * 1.5,
        fontSize: baseUnit * 3,
    },
    text_style: {
        color: color.white,
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: baseUnit * 2,
        paddingHorizontal: baseUnit,
    },
    options_container: {
        position: 'absolute',
        bottom: 10,
        height: '75%',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    option_container: {
        alignItems: 'center',
    },
    option_text: {
        color: color.white,
        fontSize: font.L,
    },
    gender_info_button: {
        backgroundColor: color.gold,
        borderRadius: 13,
        height: 26,
        position: 'absolute',
        right: -20,
        top: 0,
        width: 26,
    },
    gender_help: {
        ...fullSize,
        resizeMode: 'contain',
    },
    gender_buttons: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
    language_field: {
        width: '80%',
    },
    language_selector: {
        width: '100%',
    },
    save_container: {
        ...centered,
        height: '27%',
        width: '100%',
    },
});
