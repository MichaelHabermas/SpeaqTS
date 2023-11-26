import { throttle } from 'lodash';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { imageStyleProps } from '../../ts/types/imageStyleProps';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import Text from '../Text';

interface ISpeechBubbleProps {
    speechCount: number;
    setSpeechCount: Dispatch<SetStateAction<number>>;
}

export const SpeechBubble = ({ speechCount, setSpeechCount }: ISpeechBubbleProps): JSX.Element => {
    const { speaker, currCardToChoose, requests, requestIdx, userProfile, gameSettings, isGameInPlay } = useAppContext();
    const { languageToLearn } = userProfile;
    const { handlePlayAudio } = useAudio();

    const request: ISentenceParts | undefined = requests[requestIdx];
    const preText: string = request?.pre ?? '';
    const postText: string = request?.post ?? '';
    const currCardText: string | undefined = currCardToChoose?.cardText;
    const speechBubbleText: string = `${preText}${currCardText}${postText}`;
    const isChallengeLevel: boolean = !!gameSettings.currentLevel && gameSettings.currentLevel % CHALLENGE_LEVEL_MULTIPLE === 0;
    const viewText: string = speechCount < 3 && isChallengeLevel ? '...' : speechBubbleText;
    const isGameNotReady: boolean = !!languageToLearn && !currCardText;

    // These throttles are needed to prevent the speech bubble from playing the audio multiple times on incorrect card choice
    const handleBubbleSpeech = throttle((incrementSpeechCount: boolean = false): void => {
        if (!languageToLearn) {
            throw new Error('Language to learn is not defined');
        }

        const voiceId: PollyVoice = speaker.voice[languageToLearn];

        handlePlayAudio(speechBubbleText, voiceId);
        incrementSpeechCount && setSpeechCount((prev) => prev + 1);
    }, 500);

    useEffect(() => {
        if (currCardText && isGameInPlay.current) {
            handleBubbleSpeech();
        }
    }, [speechBubbleText]);

    return isGameNotReady ? (
        <View />
    ) : (
        <View style={s.speaker}>
            <TouchableOpacity onPress={(): void => handleBubbleSpeech(true)}>
                <Image style={s.speaker_image as imageStyleProps} source={speaker.image} />
                <View style={s.speaker_text_container}>
                    <Text style={s.speaker_text}>{viewText}</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
};
