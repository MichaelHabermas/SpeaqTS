import React from 'react';
import { Image, ImageStyle, StyleProp, View } from 'react-native';

import s from './styles';
import { ICharacter } from '../../contexts/appContext/IAppContext';
import Text from '../Text';

interface ISpeechBubble {
    character: ICharacter;
    text: string;
}

export const SpeechBubble = (props: ISpeechBubble): JSX.Element => {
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
