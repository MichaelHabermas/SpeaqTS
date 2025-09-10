import { createContext, Dispatch, PropsWithChildren, ReactElement, SetStateAction, useContext, useEffect, useState } from 'react';
import { IGameContext } from './IGameContext';
import { useAppContext } from '../appContext/AppContextProvider';
import { IGameCard } from '@/src/ts/interfaces/ICard';
import { createGameDeck, deckShuffle } from '@/src/utils/gameLogic';
import { isStar, Stars } from '@/src/ts/interfaces/IGameLevel';
import { CHOOSE_OPTION_TRANSLATION_KEY } from '@/src/utils/constants';
import Logger from '@/src/utils/logger';

const INITIAL_GAME_STARS = 3;
const INITIAL_CLICKS = 0;

const GameContext = createContext<IGameContext>({} as IGameContext);

const useProvideGame = (): IGameContext => {
  const { userProfile, gameSettings, updateLevel, levelOptions, isChallengeLevel } = useAppContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn } = userProfile;

  if (!currentDeckName || !currentLevel || !languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
    Logger.error('Game Context Error:', { currentDeckName, currentLevel, languageToLearn });
    throw new Error('Game improperly set up: Game Context: useProvideGame()');
  }

  const [currentDeck, setCurrentDeck] = useState<IGameCard[]>(createGameDeck(currentDeckName, languageToLearn));
  // Number of times the speech bubble has been triggered.
  const [speechCount, setSpeechCount] = useState<0 | 1 | 2 | 3>(0);
  const [levelStars, setLevelStars] = useState<Stars>(INITIAL_GAME_STARS);

  // TODO: Change? Make into one?
  const [, setHelpClicks] = useState<number>(INITIAL_CLICKS);
  const [, setChallengeHelpClicks] = useState<number>(INITIAL_CLICKS);
  const [, setWrongChoiceClicks] = useState<number>(INITIAL_CLICKS);

  const decrementGameStars = (): void => {
    setLevelStars((prev) => {
      const newStarVal = prev - 1;
      return isStar(newStarVal) ? newStarVal : 0;
    });
  };

  const updateStars = (setState: Dispatch<SetStateAction<number>>): void => {
    setState((prev) => {
      if (levelStars > 0 && prev >= 1) {
        decrementGameStars();
      }
      return prev < 1 ? prev + 1 : 0;
    });
  };

  const shuffleCurrentDeck = (deck: IGameCard[]): void => setCurrentDeck(deckShuffle(deck));

  const endCurrentGamePlay = (): void => {
    const currentLevelStars: Stars = levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
    const newStars: Stars = levelStars > currentLevelStars ? levelStars : currentLevelStars;
    updateLevel(newStars);
  };

  useEffect(() => {
    const shouldDecrementStarsForBubbleClicks = speechCount === 3 && isChallengeLevel && levelStars > 0;

    if (shouldDecrementStarsForBubbleClicks) {
      updateStars(setChallengeHelpClicks);
    }
  }, [speechCount]);

  return {
    currentDeck,
    updateStars,
    setHelpClicks,
    speechCount,
    setSpeechCount,
    shuffleCurrentDeck,
    isChallengeLevel,
    setWrongChoiceClicks,
    endCurrentGamePlay,
  };
};

export function useGameContext(): IGameContext {
  return useContext(GameContext);
}

export function ProvideGameContext({ children }: PropsWithChildren): ReactElement {
  const contextValue: IGameContext = useProvideGame();
  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
}
