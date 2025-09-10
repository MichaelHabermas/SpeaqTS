import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { assets } from '@/src/assets';
import { CommencementModal } from '@/src/components/speechBubbles/CommencementModal';
import { GameCardsContainer } from '@/src/components/game/MatchAndMemory/GameCardsContainer';
import { Screen } from '@/src/components/Screen';
import { SpeechBubble } from '@/src/components/speechBubbles/SpeechBubble';
import { StreakTracker } from '@/src/components/game/MatchAndMemory/StreakTracker';
import { closers } from '@/src/data/incidentals/closers';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { useGameContext } from '@/src/contexts/gameContext/GameContextProvider';
import { WINDOW_HEIGHT } from '@/src/utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getRandomArrayElement } from '@/src/utils/gameLogic';
import { useMatchAndMemoryContext } from '@/src/contexts/matchAndMemoryContext/MatchAndMemoryContextProvider';

export const MatchAndMemory = (): ReactElement => {
  const { handleNavigate } = useNavigationContext();
  const { updateStars, setHelpClicks, speechCount } = useGameContext();
  const { speaker, streak, request, currCardToChoose, isClosersOpen } = useMatchAndMemoryContext();
  const { top } = useSafeAreaInsets();

  const preText: string = request?.pre?.length ? getRandomArrayElement([...request.pre]) : '';
  const postText: string = request?.post?.length ? getRandomArrayElement([...request.post]) : '';
  const currCardText: string | undefined = currCardToChoose?.cardText;
  const gamePlayBubbleText: string = `${preText}${currCardText}${postText}`;
  const styleAdjustment = { height: WINDOW_HEIGHT - top };

  const handleNavButtonTap = (screen: ScreenName): void => {
    streak > 0 && handleNavigate(screen);
  };

  const handleHelpBtn = (): void => {
    updateStars(setHelpClicks);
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
      <View style={[s.view, styleAdjustment]}>
        <StreakTracker />
        <GameCardsContainer />
        {currCardText ? <SpeechBubble speaker={speaker} speechCount={speechCount} speechBubbleText={gamePlayBubbleText} isTappable /> : <></>}
      </View>
    </Screen>
  );
};

const s = StyleSheet.create({
  view: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
});
