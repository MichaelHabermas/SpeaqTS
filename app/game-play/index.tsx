import { ReactElement } from 'react';
import { ProvideGameContext } from '@/contexts/gameContext/GameContextProvider';
import { Game } from '@/ts/enums/Game';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { GoFishWrapper } from '@/components/gameComponent/GoFish/GoFishWrapper';
import { MatchAndMemoryWrapper } from '@/components/gameComponent/MatchAndMemory/MatchAndMemoryWrapper';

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

// TODO: Maybe don't render game component if screen isn't on the forefront? (consider options and help screens)
const GamePlayScreen = (): ReactElement => {
  const { gameSettings } = useAppContext();

  const currentGameComponent = getCurrentGameComponent(gameSettings.currentGame);

  return <ProvideGameContext>{currentGameComponent}</ProvideGameContext>;
};

export default GamePlayScreen;
