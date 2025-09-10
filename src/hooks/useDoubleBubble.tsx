import { createIncidentalBubbleChars } from '@/src/components/speechBubbles/createIncidentalBubbleChars';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { useAudioContext } from '@/src/contexts/audioContext/AudioContextProvider';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { IIncidentals } from '@/src/data/incidentals/types';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { ICommencementChars } from '@/src/ts/interfaces/ICommencementChars';
import { useEffect, useState } from 'react';

type DoubleBubbleProps = {
  screen: ScreenName;
  incidentals: IIncidentals;
};

type DoubleBubble = {
  showSecondBubble: boolean;
  bubbleChars: ICommencementChars;
};

export const useDoubleBubble = ({ screen, incidentals }: DoubleBubbleProps): DoubleBubble => {
  const { gameSettings, userProfile, gameChars } = useAppContext();
  const { isAudioClearedRef, isAudioPlayingRef } = useAudioContext();
  const { handleNavigate } = useNavigationContext();

  const [bubbleChars] = useState<ICommencementChars>(createIncidentalBubbleChars(userProfile, gameSettings.currentLevel, incidentals, gameChars));
  const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
  const [canProgress, setCanProgress] = useState<boolean>(false);

  const progressToScreen = (): void => {
    setTimeout(() => {
      handleNavigate(screen);
      setShowSecondBubble(false);
      setCanProgress(false);
    }, 1500);
  };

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

    if (!showSecondBubble) {
      setShowSecondBubble(true);
    } else if (canProgress) {
      progressToScreen();
    }
  }, [canProgress, isAudioClearedRef.current]);

  return { showSecondBubble, bubbleChars };
};
