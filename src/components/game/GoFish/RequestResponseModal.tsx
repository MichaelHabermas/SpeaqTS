import { CommencementBubble } from '@/src/components/speechBubbles/CommencementBubble';
import { ReactElement, useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { getResponsiveHeight } from '@/src/utils/responsive';
import { useAudioContext } from '@/src/contexts/audioContext/AudioContextProvider';
import { useGoFishContext } from '@/src/contexts/goFishContext/GoFishContextProvider';

export const RequestResponseModal = (): ReactElement => {
  const { isAudioClearedRef, handleAudioOops, isAudioPlayingRef } = useAudioContext();
  const { speechChars, handleEndTurn } = useGoFishContext();

  const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
  const [canProgress, setCanProgress] = useState<boolean>(false);
  // not used yet (for typing or maybe speaking)
  // const [userInputRequested, setUserInputRequested] = useState<boolean>(false);

  if (!speechChars) {
    throw new Error('Speech chars are not defined: RequestResponseModal');
  }

  /**
   * Reset audio state when modal mounts to ensure proper audio flow initialization.
   * This prevents the modal from immediately progressing before audio can be queued.
   */
  useEffect(() => {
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

    // if (userInputRequested) {
    // handle user input scenario
    // } else
    if (!showSecondBubble) {
      setShowSecondBubble(true);
    } else if (canProgress) {
      handleEndTurn();
    }
  }, [canProgress, isAudioClearedRef.current, isAudioPlayingRef.current]);

  return (
    <Modal animationType='fade' transparent>
      <View style={s.bubblesContainer}>
        <CommencementBubble opt={handleAudioOops} bubbleChar={speechChars.first} />
        {/* TODO: Speech Input Button */}
        {/* <Touchable onPress={() => {}}>
          <SpeechButton />
        </Touchable> */}
        {showSecondBubble && <CommencementBubble opt={handleAudioOops} bubbleChar={speechChars.second} isReversed />}
      </View>
    </Modal>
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
