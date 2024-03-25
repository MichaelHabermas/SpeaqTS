import { ReactElement, useEffect } from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../AppText';
import { StyleSheetTypes } from '@/styles/styles';
import { imageStyleProps } from '@/ts/types/imageStyleProps';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { fontSize, getResponsiveHeight, lineHeight } from '@/utils/responsive';

const BUBBLE_TEXT_REPLACEMENT = '...'; // See about using an emoji?

interface ISpeechBubbleProps {
    speechCount: number;
    speechBubbleText: string;
    speaker: ICharacter;
    isReversed?: boolean;
    isTappable?: boolean;
}

export const SpeechBubble = (props: ISpeechBubbleProps): ReactElement => {
    const { speaker, speechCount, speechBubbleText, isReversed, isTappable = false } = props;

    const { gameSettings, userProfile } = useAppContext();
    const { handlePlayAudio } = useAudioContext();

    const { languageToLearn } = userProfile;
    const { currentLevel } = gameSettings;

    const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel);
    const viewText: string = speechCount < 3 && isChallengeLevel ? BUBBLE_TEXT_REPLACEMENT : speechBubbleText;
    const reverseStyle: imageStyleProps = isReversed ? { transform: [{ scaleX: -1 }] } : {};

    const textStyle = (): StyleSheetTypes => {
        let style: StyleSheetTypes = {};

        // TODO: do better
        if (viewText.length > 24) {
            style = { ...style, lineHeight };
        }

        return style;
    };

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
        <Pressable style={s.c} onPress={handleBubbleTap}>
            <ImageBackground
                imageStyle={[s.c_background_image, reverseStyle]}
                style={s.c_background_view}
                source={speaker.image}
            >
                <View style={s.c_text}>
                    <AppText style={[s.text, textStyle()]}>{viewText}</AppText>
                </View>
            </ImageBackground>
        </Pressable>
    );
};

const s = StyleSheet.create({
    c: {
        height: getResponsiveHeight(20),
    },
    c_background_image: {
        resizeMode: 'contain'
    },
    c_background_view: {
        aspectRatio: 2.41,
        height: '100%',
    },
    c_text: {
        alignSelf: 'center',
        height: '56%',
        justifyContent: 'center',
        width: '95%',
    },
    text: {
        fontSize: fontSize(),
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
