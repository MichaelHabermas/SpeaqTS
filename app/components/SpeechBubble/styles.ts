import { Platform, StyleSheet } from 'react-native';

import { flexCentered, fullSize } from '../../styles/styles';

export default StyleSheet.create({
    speaker: {
        alignSelf: 'center',
        bottom: -10,
        height: 170,
        marginBottom: Platform.OS === 'ios' ? -30 : 0, // adjust to Constant // TODO: remove all margins
        position: 'absolute',
        width: '100%',
    },
    speaker_image: {
        ...fullSize,
        resizeMode: 'contain',
    },
    speaker_text: {
        // TODO: make font size change dynamically for 2 or 3 lines of text
        // fontSize: 22, // ~ Max for 3 lines of text
        // lineHeight: 29, // ~ Max for 3 lines of text
        fontSize: 30, // ~ Max for 1- 2 lines of text
        lineHeight: 40, // ~ Max for 1 - 2 lines of text
        textAlign: 'center',
    },
    speaker_text_container: {
        ...flexCentered,
        alignSelf: 'center',
        height: '56%',
        position: 'absolute',
        top: -3,
        width: '96%',
    },
});
