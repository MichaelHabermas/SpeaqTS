import { StyleSheet } from 'react-native';

import { flexCentered, platformBottom } from '../../styles/styles';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

export const speakerImage: imageStyleProps = {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
};

export default StyleSheet.create({
    speaker: {
        alignSelf: 'center',
        bottom: -10,
        height: 170,
        marginBottom: platformBottom,
        position: 'absolute',
        width: '100%',
    },
    speaker_image: {
        ...speakerImage,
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
