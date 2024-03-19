import { ReactElement, useEffect } from 'react';
import { Image, Pressable, View } from 'react-native';
import { AppText } from '../../AppText';
import s from './styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '@/styles/styles';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { imageStyleProps } from '@/ts/types/imageStyleProps';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';

const BUBBLE_TEXT_REPLACEMENT = '...'; // See about using an emoji?

interface ISpeechBubbleProps {
    speechCount: number;
    speechBubbleText: string;
    speaker: ICharacter;
    speakerStyle?: StyleSheetTypes;
    isReversed?: boolean;
    isTappable?: boolean;
}

// TODO: Maybe make simpler, and tappable above it. This would then just be a viewing component.
export const SpeechBubble = (props: ISpeechBubbleProps): ReactElement => {
    const { speaker, speakerStyle, speechCount, speechBubbleText, isReversed, isTappable = false } = props;

    const { gameSettings, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudioContext();

    const { languageToLearn } = userProfile;
    const { currentLevel } = gameSettings;
    const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel);
    // TODO: I don't like this. It should be handled outside the component
    const viewText: string = speechCount < 3 && isChallengeLevel ? BUBBLE_TEXT_REPLACEMENT : speechBubbleText;
    const reverseStyle: imageStyleProps = isReversed ? { transform: [{ scaleX: -1 }] } : {};

    // TODO: This should be declared in the context?
    const handleBubbleSpeech = (): void => {
        if (!languageToLearn) {
            throw new Error('Language to learn is not defined');
        }
        const voice: PollyVoice = speaker.charVoice[languageToLearn];

        handlePlayAudio({ sentence: speechBubbleText, voice });
    };

    const handleBubbleTap = (): void => {
        if (isTappable) {
            handleBubbleSpeech();
        }
    };

    useEffect(() => {
        handleBubbleSpeech();
    }, [speechBubbleText]);

    return (
        <View style={speakerStyle ?? s.speaker}>
            <Pressable onPress={handleBubbleTap}>
                <View>
                    <Image style={[s.speaker_image, reverseStyle]} source={speaker.image} />
                    <View style={s.speaker_text_container}>
                        <AppText style={s.speaker_text}>{viewText}</AppText>
                    </View>
                </View>
            </Pressable>
        </View>
    );
};
