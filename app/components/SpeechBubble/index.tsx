import { throttle } from 'lodash';
import { Dispatch, ReactElement, SetStateAction, useEffect } from 'react';
import { Image, Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { imageStyleProps } from '../../ts/types/imageStyleProps';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { getIsChallengeLevel } from '../../utils/getIsChallengeLevel';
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
    isTappable?: boolean;
}

export const SpeechBubble = ({
    speaker,
    speakerStyle,
    speechCount,
    setSpeechCount,
    speechBubbleText,
    isReversed,
    isTappable = false,
}: ISpeechBubbleProps): ReactElement => {
    const { currCardToChoose, gameSettings, userProfile, isGameInPlay } = useAppContext();
    const { handlePlayAudio } = useAudio();

    const { languageToLearn } = userProfile;
    const { currentLevel } = gameSettings;
    const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel);
    const viewText: string = speechCount < 3 && isChallengeLevel ? BUBBLE_TEXT_REPLACEMENT : speechBubbleText;
    const currCardText: string | undefined = currCardToChoose?.cardText;
    const reverseStyle: imageStyleProps = isReversed ? { transform: [{ scaleX: -1 }] } : {};

    // These throttles are needed to prevent the speech bubble from playing the audio multiple times on incorrect card choice
    const handleBubbleSpeech = throttle((incrementSpeechCount: boolean = false): void => {
        if (!languageToLearn) {
            throw new Error('Language to learn is not defined');
        }
        const voice: PollyVoice = speaker.charVoice[languageToLearn];

        handlePlayAudio(speechBubbleText, voice);
        incrementSpeechCount && setSpeechCount((prev) => prev + 1);
    }, 500);

    const handleBubbleTap = (): void => {
        if (isTappable) {
            handleBubbleSpeech();
        }
    };

    const bubbleContents = (
        <View>
            <Image style={[s.speaker_image, reverseStyle]} source={speaker.image} />
            <View style={s.speaker_text_container}>
                <Text style={s.speaker_text}>{viewText ?? BUBBLE_TEXT_REPLACEMENT}</Text>
            </View>
        </View>
    );

    const bubbleWrapper = (component: ReactElement): ReactElement =>
        isTappable ? <Pressable onPress={handleBubbleTap}>{component}</Pressable> : component;

    useEffect(() => {
        // " && !speakerStyle " : this is a hack until we sort out the back end
        if (currCardText && isGameInPlay.current && !speakerStyle) {
            handleBubbleSpeech();
        }
    }, [speechBubbleText]);

    return <View style={speakerStyle ?? s.speaker}>{bubbleWrapper(bubbleContents)}</View>;
};
