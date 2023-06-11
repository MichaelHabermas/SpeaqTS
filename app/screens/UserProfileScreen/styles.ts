import { StyleSheet } from 'react-native';

import { centered, flexCentered, fullSize } from '../../styles/config/styles';
import { defaultTheme } from '../../styles/config/themes';

const { color, baseUnit, font } = defaultTheme;

export default StyleSheet.create({
    button: {
        borderRadius: baseUnit * 2,
        padding: baseUnit,
    },
    button_close: {
        backgroundColor: color.dodger_blue,
    },
    centered_view: {
        ...flexCentered,
        marginBottom: 22,
    },
    gender_buttons: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
    gender_help: {
        ...fullSize,
        resizeMode: 'contain',
    },
    gender_info_button: {
        backgroundColor: color.gold,
        borderRadius: 13,
        height: 26,
        position: 'absolute',
        right: -20,
        top: -5,
        width: 26,
    },
    language_field: {
        width: '80%',
    },
    language_selector: {
        width: '100%',
    },
    modal_text: {
        fontSize: baseUnit * 2.5,
        marginBottom: baseUnit * 1.5,
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    modal_view: {
        alignItems: 'center',
        backgroundColor: color.gorse,
        borderRadius: baseUnit * 2,
        margin: baseUnit * 2,
        padding: 15,
        shadowColor: color.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    option_container: {
        alignItems: 'center',
    },
    option_text: {
        color: color.white,
        fontSize: font.L,
    },
    options_container: {
        alignItems: 'center',
        bottom: 10,
        height: '75%',
        justifyContent: 'space-between',
        position: 'absolute',
    },
    save_container: {
        ...centered,
        height: '27%',
        width: '100%',
    },
    text_style: {
        color: color.white,
        fontSize: baseUnit * 2,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
    },
});
