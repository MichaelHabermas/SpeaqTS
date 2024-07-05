import { ReactElement, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { useRouter } from 'expo-router';
import { ScreenName } from '@/ts/enums/ScreenName';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';
import { createIncidentalBubbleChars } from '@/components/speechBubbles/createIncidentalBubbleChars';
import { openers } from '@/data/incidentals/openers';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { getResponsiveHeight } from '@/utils/responsive';

const Greeting = (): ReactElement => {
  const router = useRouter();
  const { gameSettings, userProfile } = useAppContext();
  const { isAudioCleared } = useAudioContext();

  const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
  const [canProgress, setCanProgress] = useState<boolean>(false);
  const [bubbleChars] = useState<ICommencementChars>(createIncidentalBubbleChars(userProfile, gameSettings.currentLevel, openers));

  const progressToGamePlay = (): void => {
    // <Button onPress={progressToGamePlay} title='go' />
    setTimeout(() => router.replace(ScreenName.GamePlay), 1000);
  };

  useEffect(() => {
    // TODO: not bad, can do better. Maybe gather into a hook
    if (!showSecondBubble && isAudioCleared) {
      setShowSecondBubble(true);
    }
    // setTimeout(() => setShowSecondBubble(true), 3000);
  }, [isAudioCleared]);

  useEffect(() => {
    if (showSecondBubble) {
      setCanProgress(true);
    }
  }, [showSecondBubble]);

  useEffect(() => {
    console.log('isAudioCleared', isAudioCleared);
    console.log('canProgress', canProgress);
    if (isAudioCleared && canProgress) {
      progressToGamePlay();
    }
  }, [canProgress, isAudioCleared]);

  return (
    <Screen navButtonProps={{}}>
      <View style={s.bubbles_container}>
        <CommencementBubble bubbleChar={bubbleChars.first} />
        {showSecondBubble && <CommencementBubble bubbleChar={bubbleChars.second} isReversed />}
      </View>
    </Screen>
  );
};

export default Greeting;

const s = StyleSheet.create({
  bubbles_container: {
    alignItems: 'center',
    height: getResponsiveHeight(80),
    justifyContent: 'space-evenly',
  },
});
