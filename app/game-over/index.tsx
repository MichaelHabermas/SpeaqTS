import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { ReactElement } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GameOverNavButtons } from 'components/gameOver/GameOverNavButtons';
import { INavButtonProps, Screen } from '@/components/Screen';
import { TriStarContainer } from '@/components/TriStarContainer';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Stars } from '@/ts/interfaces/IGameLevel';
import { useTranslations } from '@/utils/translations/useTranslations';
import { GameOverBanner } from '@/components/gameOver/GameOverBanner';
import { GameOverDetails } from '@/components/gameOver/GameOverDetails';
import { Logger } from '@/utils/logger';

const GameOverScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { gameSettings, getCurrentLevelStars } = useAppContext();
  const { currentScreen } = useNavigationContext();

  const { currentLevel, currentDeckName } = gameSettings;

  if (!currentLevel || !currentDeckName || currentScreen !== ScreenName.GameOver) {
    Logger.error('Game Over Screen improperly set up', { currentLevel, currentDeckName, currentScreen });
    return (
      <View>
        <Text>No Dice</Text>
      </View>
    );
  }

  const nextLevel: number = currentLevel + 1;
  const currLevelText: string = `${t('level')} ${currentLevel}`;
  const translatedDeckName = t(`game_option_names.${currentDeckName}`);
  const currDeckText: string = `${t('deck')}: ${translatedDeckName}`;
  const nextLevelText: string = `${t('next_level')}: ${nextLevel}`;
  const currentGameStars: Stars = getCurrentLevelStars();
  const navButtonProps: INavButtonProps = {};

  return (
    <Screen darkScreen navButtonProps={navButtonProps}>
      <View style={s.c}>
        <GameOverBanner currLevelText={currLevelText} />
        <View style={s.c_stars}>
          <TriStarContainer stars={currentGameStars} />
        </View>
        <GameOverDetails currDeckText={currDeckText} nextLevelText={nextLevelText} />
        <GameOverNavButtons />
      </View>
    </Screen>
  );
};

export default GameOverScreen;

const s = StyleSheet.create({
  c: {
    justifyContent: 'space-between',
    flex: 1,
    alignItems: 'center',
  },
  c_stars: {
    transform: [{ scale: 0.75 }],
  },
});
