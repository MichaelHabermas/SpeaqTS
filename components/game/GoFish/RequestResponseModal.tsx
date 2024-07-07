import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { ReactElement, useEffect, useLayoutEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { getResponsiveHeight } from '@/utils/responsive';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { useGoFishContext } from '@/contexts/goFishContext/GoFishContextProvider';

export const RequestResponseModal = (): ReactElement => {
  const { isAudioClearedRef, isAudioPlayingRef } = useAudioContext();
  const { speechChars, isSpeechOpen, setIsSpeechOpen, updateTurn, handleFoundPair } = useGoFishContext();

  const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
  const [canProgress, setCanProgress] = useState<boolean>(false);
  const [userInputRequested, setUserInputRequested] = useState<boolean>(false);

  const handleEndTurn = (): void => {
    setInterval(() => {
      handleFoundPair();
      setIsSpeechOpen(false);
      updateTurn();
      setUserInputRequested(false);
      setCanProgress(false);
      setShowSecondBubble(false);
    }, 2000);
  };

  useLayoutEffect(() => {
    isAudioClearedRef.current = false;
  }, []);

  useEffect(() => {
    if (showSecondBubble) {
      isAudioClearedRef.current = false;
      setCanProgress(true);
    }
  }, [showSecondBubble]);

  useEffect(() => {
    const noAudio = isAudioClearedRef.current && !isAudioPlayingRef.current;

    if (!noAudio) {
      return;
    }

    if (userInputRequested) {
      // handle user input scenario
    } else if (!showSecondBubble) {
      setShowSecondBubble(true);
    } else if (canProgress) {
      handleEndTurn();
    }
  }, [canProgress, isAudioClearedRef.current, isAudioPlayingRef.current]);

  return speechChars ? (
    <Modal animationType={'fade'} transparent={true} visible={isSpeechOpen}>
      <View style={s.bubblesContainer}>
        <CommencementBubble bubbleChar={speechChars.first} />
        {/* TODO: SpeechButton */}
        {/* <Touchable onPress={() => {}}>
          <SpeechButton />
        </Touchable> */}
        {showSecondBubble && <CommencementBubble bubbleChar={speechChars.second} isReversed />}
      </View>
    </Modal>
  ) : (
    <></>
  );
};

const s = StyleSheet.create({
  bubblesContainer: {
    alignSelf: 'center',
    bottom: -100,
    height: getResponsiveHeight(60),
    justifyContent: 'space-evenly',
  },
});
