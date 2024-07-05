import { createContext, Dispatch, ReactElement, SetStateAction, useContext, useEffect, useState } from 'react';
import { IGameContext } from './IGameContext';
import { useAppContext } from '../appContext/AppContextProvider';
import { IGameCard } from '@/ts/interfaces/ICard';
import { createGameDeck, deckShuffle } from '@/utils/gameLogic';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { isStar, Stars } from '@/ts/interfaces/IGameLevel';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useRouter } from 'expo-router';

const INITIAL_GAME_STARS = 3;
const INITIAL_CLICKS = 0;
const COMMENCEMENT_SPEECH_BUFFER = 7000;

const GameContext = createContext<IGameContext>({} as IGameContext);

const useProvideGame = (): IGameContext => {
  const router = useRouter();

  const { userProfile, gameSettings, updateLevel, levelOptions } = useAppContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn } = userProfile;

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Game Context');
  }

  const [currentDeck, setCurrentDeck] = useState<IGameCard[]>(createGameDeck(currentDeckName, languageToLearn));
  /** Number of times the speech bubble has been triggered. */
  const [speechCount, setSpeechCount] = useState<0 | 1 | 2 | 3>(0);
  const [levelStars, setLevelStars] = useState<Stars>(INITIAL_GAME_STARS);

  // TODO: Change? Make into one?
  const [, setHelpClicks] = useState<number>(INITIAL_CLICKS);
  const [, setChallengeHelpClicks] = useState<number>(INITIAL_CLICKS);
  const [, setWrongChoiceClicks] = useState<number>(INITIAL_CLICKS);

  const isSandBoxLevel: boolean = currentLevel === levelOptions.length + 1;
  const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel, isSandBoxLevel);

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

  const handleGameOver = (stars: Stars): void => {
    updateLevel(stars);
    setTimeout(() => router.replace(ScreenName.GameOver), 100);
  };

  const endCurrentGamePlay = (): void => {
    const currentLevelStars: Stars = levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
    const newStars: Stars = levelStars > currentLevelStars ? levelStars : currentLevelStars;

    // TODO: DO BETTER (look at greetings screen)
    setTimeout(() => {
      handleGameOver(newStars);
      // setIsClosersOpen(false);
    }, COMMENCEMENT_SPEECH_BUFFER);
  };

  useEffect(() => {
    const shouldDecrementStarsForBubbleClicks = speechCount === 3 && isChallengeLevel && levelStars > 0;

    if (shouldDecrementStarsForBubbleClicks) {
      updateStars(setChallengeHelpClicks);
    }
  }, [speechCount]);

  return {
    currentDeck,
    handleGameOver,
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

export function ProvideGameContext({ children }): ReactElement {
  const contextValue: IGameContext = useProvideGame();
  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
}
