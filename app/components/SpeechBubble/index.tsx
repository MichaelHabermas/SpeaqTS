import React from 'react';
import { Image, ImageStyle, StyleProp, View } from 'react-native';

import { ICharacter } from '../../contexts/appContext/IAppContext';
import Text from '../Text';
import s from './styles';

interface ISpeechBubble {
    character: ICharacter;
    text: string;
}

const SpeechBubble = (props: ISpeechBubble): JSX.Element => {
    const { character, text } = props;

    return (
        <View style={s.speaker}>
            <Image style={s.speaker_image as StyleProp<ImageStyle>} source={character.image} />
            <View style={s.speaker_text_container}>
                <Text style={s.speaker_text}>{text}</Text>
            </View>
        </View>
    );
};

export default SpeechBubble;
