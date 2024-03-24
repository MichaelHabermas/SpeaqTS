import { ReactElement, useEffect, useRef } from 'react';
import { Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../AppText';
import { border , StyleSheetTypes } from '@/styles/styles';
import { imageStyleProps } from '@/ts/types/imageStyleProps';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { defaultTheme } from '@/styles/themes';
import { deviceSize, getResponsiveHeight } from '@/utils/responsive';
import { keysOf } from '@/ts/types/utils';

const { baseUnit, color } = defaultTheme;
const BUBBLE_TEXT_REPLACEMENT = '...'; // See about using an emoji?

const fontSize = (): number => {
    if (deviceSize.isTablet) {
        return baseUnit * 3;
    } else if (deviceSize.isMedPhone) {
        return baseUnit * 1.8;
    } else if (deviceSize.isSmallPhone) {
        return baseUnit * 1.6;
    } else {
        return baseUnit * 1.6;
    }
};
const multiplier: number = deviceSize.isTablet ? .2 : 0.2;
const lineHeight: number = fontSize() + (fontSize() * multiplier);

interface ISpeechBubbleProps {
    speechCount: number;
    speechBubbleText: string;
    speaker: ICharacter;
    isReversed?: boolean;
    isTappable?: boolean;
}

// TODO: Maybe make simpler, and tappable above it. This would then just be a viewing component.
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

        // do better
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
                resizeMode="contain"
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
        // ...border(),
        height: getResponsiveHeight(20),
    },
    c_background_image: {
        // resizeMode: 'contain'
    },
    c_background_view: {
        ...border(color.black, 1),
        aspectRatio: 2.41,
        height: '100%',
    },
    c_text: {
        ...border(color.red, 1),
        // alignContent: 'center',
        // alignItems: 'center',
        alignSelf: 'center',
        height: '56%',
        justifyContent: 'center',
        width: '95%',
    },
    text: {
        ...border(color.gold, 1),
        fontSize: fontSize(),
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
