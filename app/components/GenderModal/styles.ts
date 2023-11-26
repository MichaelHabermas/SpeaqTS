import { StyleSheet } from 'react-native';

import { flexCentered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, baseUnit } = defaultTheme;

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
        marginBottom: 22, // TODO: remove all margins
    },
    modal_text: {
        fontSize: baseUnit * 2.5,
        marginBottom: baseUnit * 1.5, // TODO: remove all margins
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    modal_view: {
        alignItems: 'center',
        backgroundColor: color.gorse,
        borderRadius: baseUnit * 2,
        margin: baseUnit * 2, // TODO: remove all margins
        padding: 15,
        shadowColor: color.black,
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 4,
    },
    text_style: {
        color: color.white,
        fontSize: baseUnit * 2,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
    },
});
