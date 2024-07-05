import { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { useAppContext } from '../appContext/AppContextProvider';
import { IMatchAndMemoryContext } from './IMatchAndMemoryContext';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { getRandomArrayElement, getRandomIdx } from '@/utils/gameLogic';
import { characters } from '@/data/characters';
import { IGameCard } from '@/ts/interfaces/ICard';
import { memory_levels } from '@/data/memory_levels';
import { ISentenceParts } from '@/ts/interfaces/ISentenceParts';
import { CHALLENGE_LEVEL_MULTIPLE, LEVEL_MIN } from '@/utils/constants';
import { useGameContext } from '../gameContext/GameContextProvider';

export const INIT_STREAK = 12;

const MatchAndMemoryContext = createContext<IMatchAndMemoryContext>({} as IMatchAndMemoryContext);

const useProvideMatchAndMemory = (): IMatchAndMemoryContext => {
  const { userProfile, gameSettings } = useAppContext();
  const { currentDeck, shuffleCurrentDeck, isChallengeLevel, setSpeechCount, updateStars, setWrongChoiceClicks, endCurrentGamePlay } = useGameContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn } = userProfile;

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Match and Memory Context');
  }

  const currSentenceParts: ISentenceParts[] = memory_levels[languageToLearn].levels[currentLevel];

  const [requests, setRequests] = useState<ISentenceParts[]>(currSentenceParts);
  const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
  const [currCardToChoose, setCurrCardToChoose] = useState<IGameCard | undefined>();
  const [speaker, setSpeaker] = useState<ICharacter>(getRandomArrayElement(characters));
  const [streak, setStreak] = useState<number>(INIT_STREAK);
  const [isClosersOpen, setIsClosersOpen] = useState<boolean>(false);

  const request: ISentenceParts | undefined = requests[requestIdx];

  const handleCardTap = (cardText: string): void => {
    /**
     * Prevents over-selecting cards, or from rushing ahead of the audio.
     * TODO: consider stopping the audio prematurely on tap, or preventing progress until audio is done
     * if (streak <= 0 || !isAudioCleared) {
     */
    if (streak <= 0) {
      return;
    }

    const isCorrectChoice = cardText === currCardToChoose?.cardText;
    const isLastCard = streak <= 1;

    setSpeechCount(0);

    if (isCorrectChoice && isLastCard) {
      setIsClosersOpen(true);
      decrementStreak();
    } else if (isCorrectChoice) {
      handleCorrectCardChoice();
    } else {
      // Incorrect choice
      updateStars(setWrongChoiceClicks);
      shuffleDeckAndReset();
    }
  };

  const resetStreak = (): void => setStreak(INIT_STREAK);

  const decrementStreak = (): void => setStreak((prev) => prev - 1);

  const determineNextCard = (): void => {
    const currentAvailableCards: IGameCard[] = currentDeck.map((c) => (c.isFlipped ? null : c)).filter((c): c is IGameCard => !!c);

    if (currentAvailableCards.length) {
      const newCardToChoose: IGameCard = getRandomArrayElement(currentAvailableCards);

      requests.length > 1 && setRandomRequestIdx();
      setCurrCardToChoose(newCardToChoose);
    }
  };

  const shuffleDeckAndReset = (): void => {
    shuffleCurrentDeck(currentDeck);
    resetStreak();
  };

  const setRandomRequestIdx = (): void => {
    const randomIdx: number = getRandomIdx(requests.length);
    setRequestIdx(randomIdx);
  };

  const handleCorrectCardChoice = (): void => {
    const randomChar: ICharacter = getRandomArrayElement(characters);
    determineNextCard();
    decrementStreak();
    setSpeaker(randomChar);
  };

  const updateLevelRequests = (): void => {
    if (isChallengeLevel) {
      constructChallengeLevel();
    } else {
      setRequests(currSentenceParts);
    }
  };

  const constructChallengeLevel = (): void => {
    let cumulativeRequests: ISentenceParts[] = [];

    for (let i = CHALLENGE_LEVEL_MULTIPLE; i > LEVEL_MIN; i--) {
      const levelToAddIdx: number = currentLevel - i;
      const newRequests: ISentenceParts[] = memory_levels[levelToAddIdx] ?? [];
      cumulativeRequests = [...cumulativeRequests, ...newRequests];
    }

    setRequests(cumulativeRequests);
  };

  // const setCurrentGameDeck = (): void => {
  //     const updatedDeck: IGameCard[] = createGameDeck(currentDeckName, languageToLearn);
  //     shuffleDeck(updatedDeck);
  // };
  // useEffect(() => {
  //     setCurrentGameDeck();
  // }, []);

  useEffect(() => {
    determineNextCard();
  }, [currentDeck]);

  // ?? TODO: Look  at me later
  useEffect(() => {
    updateLevelRequests();
  }, [currentLevel]);

  useEffect(() => {
    if (isClosersOpen) {
      endCurrentGamePlay();
    }
  }, [isClosersOpen]);

  return {
    handleCardTap,
    request,
    speaker,
    streak,
    currCardToChoose,
    isClosersOpen,
  };
};

export function useMatchAndMemoryContext(): IMatchAndMemoryContext {
  return useContext(MatchAndMemoryContext);
}

export function ProvideMatchAndMemoryContext({ children }): ReactElement {
  const contextValue: IMatchAndMemoryContext = useProvideMatchAndMemory();
  return <MatchAndMemoryContext.Provider value={contextValue}>{children}</MatchAndMemoryContext.Provider>;
}
