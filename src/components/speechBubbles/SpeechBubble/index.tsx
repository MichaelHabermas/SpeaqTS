import { ReactElement, useEffect } from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../AppText';
import { imageStyleProps } from '@/src/ts/types/imageStyleProps';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';
import { useAudioContext } from '@/src/contexts/audioContext/AudioContextProvider';
import { bubbleTextFontSize, getResponsiveHeight } from '@/src/utils/responsive';

const BUBBLE_TEXT_REPLACEMENT = '...'; // See about using an emoji?

interface ISpeechBubbleProps {
  speechCount: number;
  speechBubbleText: string;
  speaker: IGameCharacter;
  isReversed?: boolean;
  isTappable?: boolean;
  opt?: undefined | (() => void);
}

export const SpeechBubble = (props: ISpeechBubbleProps): ReactElement => {
  const { speaker, opt, speechCount, speechBubbleText, isReversed, isTappable = false } = props;

  const { userProfile, isChallengeLevel } = useAppContext();
  const { handlePlayAudio } = useAudioContext();

  const { languageToLearn } = userProfile;

  const viewText: string = speechCount < 3 && isChallengeLevel ? BUBBLE_TEXT_REPLACEMENT : speechBubbleText;
  const reverseStyle: imageStyleProps = isReversed ? { transform: [{ scaleX: -1 }] } : {};

  // TODO: This should be declared in the context?
  const handleBubbleSpeech = (): void => {
    if (!languageToLearn) {
      throw new Error('Language to learn is not defined: SpeechBubble');
    }
    const voice: PollyVoice = speaker.charVoice;
    handlePlayAudio({ sentence: speechBubbleText, voice });
  };

  const handleBubbleTap = (): void => {
    opt?.();

    if (isTappable) {
      handleBubbleSpeech();
    }
  };

  useEffect(() => handleBubbleSpeech(), [speechBubbleText]);

  return (
    <Pressable accessibilityLabel={viewText} style={s.c} onPress={handleBubbleTap}>
      <ImageBackground imageStyle={[s.c_background_image, reverseStyle]} style={s.c_background_view} source={speaker.bubble}>
        <View style={s.c_text}>
          <AppText style={s.text} fontSize={bubbleTextFontSize()}>
            {viewText}
          </AppText>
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
    resizeMode: 'contain',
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
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
