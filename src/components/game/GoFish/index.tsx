import { assets } from '@/src/assets';
import { Screen } from '@/src/components/Screen';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/src/utils/constants';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { PlayersContainer } from './PlayersContainer';
import { useGoFishContext } from '@/src/contexts/goFishContext/GoFishContextProvider';
import { CommencementModal } from '@/src/components/speechBubbles/CommencementModal';
import { closers } from '@/src/data/incidentals/closers';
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
});
