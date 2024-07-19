import { createIncidentalBubbleChars } from '@/components/speechBubbles/createIncidentalBubbleChars';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { IIncidentals } from '@/data/incidentals/types';
import { ScreenName } from '@/ts/enums/ScreenName';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';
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
  }, [canProgress, isAudioClearedRef.current, isAudioPlayingRef.current]);

  return { showSecondBubble, bubbleChars };
};
