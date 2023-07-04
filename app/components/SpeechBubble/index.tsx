import { debounce } from 'lodash';
import React, { useCallback, useEffect } from 'react';
import { Image, ImageStyle, StyleProp, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import Text from '../Text'; 

export const SpeechBubble = ({ speechCount }): JSX.Element => {
    const { speaker, currCardToChoose, requests, requestIdx, userProfile, gameSettings } = useAppContext();
    const { handlePlayAudio, canPlayAudio } = useAudio();
    
    const request: ISentenceParts | undefined = requests[requestIdx];
    const preText: string = request?.pre ?? '';
    const postText: string = request?.post ?? '';
    const currCardText: string = currCardToChoose.cardText;
    const speechBubbleText: string = `${preText}${currCardText}${postText}`;
    const isChallengeLevel: boolean = !!gameSettings.currentLevel && gameSettings.currentLevel % CHALLENGE_LEVEL_MULTIPLE === 0;
    const viewText = speechCount < 3 && isChallengeLevel ? '...' : speechBubbleText;

    const handleBubbleSpeech = (): void => {
        if (!userProfile.languageToLearn) {
            throw new Error('Language to learn is not defined');
        }
        console.log('handleBubbleSpeech canPlayAudio', canPlayAudio);
        if (canPlayAudio) {
            const voiceId: PollyVoice = speaker.voice[userProfile.languageToLearn];
            console.log('handleBubbleSpeech', speechBubbleText, voiceId);
            handlePlayAudio(speechBubbleText, voiceId);
        }
    };

    const handlePressBubble = useCallback(debounce((): void => {
        handleBubbleSpeech();
    }, 500), [speaker, speechBubbleText]);

    useEffect(() => {
        handleBubbleSpeech();
    }, [request]);

    return (
        <View style={s.speaker}>
            <TouchableOpacity onPress={(): void => handlePressBubble()}>
                <Image style={s.speaker_image as StyleProp<ImageStyle>} source={speaker.image} />
                <View style={s.speaker_text_container}>
                    <Text style={s.speaker_text}>{viewText}</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
};
