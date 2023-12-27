import { throttle } from 'lodash';
import { Dispatch, ReactElement, SetStateAction, useEffect } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import Text from '../Text';

const BUBBLE_TEXT_REPLACEMENT = '...'; // See about using an emoji?

interface ISpeechBubbleProps {
    speechCount: number;
    setSpeechCount: Dispatch<SetStateAction<number>>;
    speechBubbleText: string;
    speaker: ICharacter;
    speakerStyle?: StyleSheetTypes;
    isReversed?: boolean;
}

export const SpeechBubble = ({
    speaker,
    speakerStyle,
    speechCount,
    setSpeechCount,
    speechBubbleText,
    isReversed,
}: ISpeechBubbleProps): ReactElement => {
    const { currCardToChoose, gameSettings, userProfile, isGameInPlay } = useAppContext();
    const { languageToLearn } = userProfile;
    const { handlePlayAudio } = useAudio();

    const isChallengeLevel: boolean = !!gameSettings.currentLevel && gameSettings.currentLevel % CHALLENGE_LEVEL_MULTIPLE === 0;
    const viewText: string = speechCount < 3 && isChallengeLevel ? BUBBLE_TEXT_REPLACEMENT : speechBubbleText;
    const currCardText: string | undefined = currCardToChoose?.cardText;
    const isGameReady: boolean = !!languageToLearn && !!currCardText;
    const reverseStyle: imageStyleProps = isReversed ? { transform: [{ scaleX: -1 }] } : {};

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

    return isGameReady ? (
        <View style={speakerStyle ?? s.speaker}>
            <TouchableOpacity onPress={(): void => handleBubbleSpeech(true)}>
                <Image style={[s.speaker_image, reverseStyle]} source={speaker.image} />
                <View style={s.speaker_text_container}>
                    <Text style={s.speaker_text}>{viewText}</Text>
                </View>
            </TouchableOpacity>
        </View>
    ) : (
        <View />
    );
};
