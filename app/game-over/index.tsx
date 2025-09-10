import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameOverNavButtons } from '@/src/components/gameOver/GameOverNavButtons';
import { INavButtonProps, Screen } from '@/src/components/Screen';
import { TriStarContainer } from '@/src/components/TriStarContainer';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { Stars } from '@/src/ts/interfaces/IGameLevel';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { GameOverBanner } from '@/src/components/gameOver/GameOverBanner';
import { GameOverDetails } from '@/src/components/gameOver/GameOverDetails';
import { Loading } from '@/src/components/Loading';

const GameOverScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { gameSettings, getCurrentLevelStars } = useAppContext();
  const { currentScreen } = useNavigationContext();

  const { currentLevel, currentDeckName } = gameSettings;

  if (!currentLevel || !currentDeckName || currentScreen !== ScreenName.GameOver) {
    return <Loading />;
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
