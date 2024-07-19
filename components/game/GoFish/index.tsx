import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { ReactElement, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { PlayersContainer } from './PlayersContainer';
import { useGoFishContext } from '@/contexts/goFishContext/GoFishContextProvider';
import { CommencementModal } from '@/components/speechBubbles/CommencementModal';
import { closers } from '@/data/incidentals/closers';
import { RequestResponseModal } from './RequestResponseModal';

export const GoFish = (): ReactElement => {
  const { handleNavigate } = useNavigationContext();
  const { isClosersOpen, isSpeechOpen, speechChars } = useGoFishContext();

  const handleNavButtonTap = (screen: ScreenName): void => {
    handleNavigate(screen);
  };

  const handleHelpBtn = (): void => {
    handleNavButtonTap(ScreenName.Help);
  };

  const handleOptionsBtn = (): void => {
    handleNavButtonTap(ScreenName.Options);
  };

  const navButtonProps = {
    navLeft: handleOptionsBtn,
    navLeftIcon: assets.buttons.optionsIconLight,
    navRight: handleHelpBtn,
    navRightIcon: assets.buttons.helpIconLight,
  };

  return (
    <Screen navButtonProps={navButtonProps}>
      {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>}
      {isSpeechOpen && speechChars ? <RequestResponseModal /> : <></>}
      <View style={s.c}>
        <PlayersContainer />
      </View>
    </Screen>
  );
};

const s = StyleSheet.create({
  c: {
    height: WINDOW_HEIGHT,
    width: WINDOW_WIDTH,
  },
  c_middle: {
    flex: 1,
    flexDirection: 'row',
  },
  chars: {
    flex: 1,
  },
});
