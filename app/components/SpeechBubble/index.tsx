import React, { useEffect } from 'react';
import { Image, ImageStyle, StyleProp, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { PollyVoice } from '../../utils/audioLogic/PollyVoice';
import { useAudio } from '../../utils/audioLogic/useAudio';
import Text from '../Text';

export const SpeechBubble = (): JSX.Element => {
    const { speaker, currCardToChoose, requests, requestIdx, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudio();
    
    const request: ISentenceParts | undefined = requests[requestIdx];
    const preText: string = request?.pre ?? '';
    const postText: string = request?.post ?? '';
    const currCardText: string = currCardToChoose.cardText;
    const speechBubbleText: string = `${preText}${currCardText}${postText}`;

    useEffect(() => {
        if (!userProfile.languageToLearn) {
            throw new Error('Language to learn is not defined');
        }
        const voiceId: PollyVoice = speaker.voice[userProfile.languageToLearn];
        handlePlayAudio(speechBubbleText, voiceId);
    }, [request]);

    return (
        <View style={s.speaker}>
            <Image style={s.speaker_image as StyleProp<ImageStyle>} source={speaker.image} />
            <View style={s.speaker_text_container}>
                <Text style={s.speaker_text}>{speechBubbleText}</Text>
            </View>
        </View>
    );
};
