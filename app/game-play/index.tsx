import { ReactElement } from 'react';
import { ProvideGameContext } from '@/src/contexts/gameContext/GameContextProvider';
import { Game } from '@/src/ts/enums/Game';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { GoFishWrapper } from '@/src/components/game/GoFish/GoFishWrapper';
import { MatchAndMemoryWrapper } from '@/src/components/game/MatchAndMemory/MatchAndMemoryWrapper';
import Logger from '@/src/utils/logger';
import { Loading } from '@/src/components/Loading';
import { CHOOSE_OPTION_TRANSLATION_KEY } from '@/src/utils/constants';

const getCurrentGameComponent = (currentGame: Game): ReactElement => {
  switch (currentGame) {
    case Game.MatchAndMemory:
      return <MatchAndMemoryWrapper />;
    case Game.GoFish:
      return <GoFishWrapper />;
    default:
      throw new Error('Unhandled game configuration.');
  }
};

const GamePlayScreenView = ({ currentGame }: { currentGame: Game }): ReactElement => {
  const currentGameComponent = getCurrentGameComponent(currentGame);

  return <ProvideGameContext>{currentGameComponent}</ProvideGameContext>;
};

const GamePlayScreen = (): ReactElement => {
  const { userProfile, gameSettings } = useAppContext();
  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn } = userProfile;

  if (!currentDeckName || !currentLevel || !languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
    Logger.error('Game Context Error:', { currentDeckName, currentLevel, languageToLearn });
    return <Loading />;
  }

  return <GamePlayScreenView currentGame={gameSettings.currentGame} />;
};

export default GamePlayScreen;
