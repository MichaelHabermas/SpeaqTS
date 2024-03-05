import { createContext, Dispatch, ReactElement, SetStateAction, useContext, useEffect, useState } from 'react';
import { IGameContext } from './IGameContext';
import { useAppContext } from '../appContext/AppContextProvider';
import { ISentenceParts } from '@/ts/interfaces/ISentenceParts';
import { IGameCard } from '@/ts/interfaces/ICard';
import { deckShuffle, getRandomArrayElement, getRandomIdx } from '@/utils/gameLogic';
import { characters } from '@/data/characters';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { decks } from '@/data/decks';
import { CHALLENGE_LEVEL_MULTIPLE, INIT_STREAK, LEVEL_MIN } from '@/utils/constants';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { isStar, Stars } from '@/ts/interfaces/IGameLevel';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useRouter } from 'expo-router';
import { Deck } from '@/ts/enums/Deck';

const INITIAL_GAME_STARS = 3;
const INITIAL_CLICKS = 0;
const COMMENCEMENT_SPEECH_BUFFER = 4000;

const GameContext = createContext<IGameContext>({} as IGameContext);

const useProvideGame = (): IGameContext => {
    const router = useRouter();

    const { appData, updateLevel, levelOptions } = useAppContext();

    const { userProfile, gameSettings, levels } = appData;
    const { currentDeckName, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    if (!currentDeckName || !currentLevel || !languageToLearn || !levels) {
        throw new Error('Game improperly set up');
    }

    const currSentenceParts: ISentenceParts[] = levels[currentLevel];

    const [currCardToChoose, setCurrCardToChoose] = useState<IGameCard | undefined>();
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(getRandomArrayElement(characters));
    const [requests, setRequests] = useState<ISentenceParts[]>(currSentenceParts);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    const [currentDeck, setCurrentDeck] = useState<IGameCard[]>([]);
    const [speechCount, setSpeechCount] = useState<number>(0);
    const [gameStars, setGameStars] = useState<Stars>(INITIAL_GAME_STARS);
    const [, setHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setChallengeHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setWrongChoiceClicks] = useState<number>(INITIAL_CLICKS);
    const [isClosersOpen, setIsClosersOpen] = useState<boolean>(false);

    const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel);
    const request: ISentenceParts | undefined = requests[requestIdx];
    // const securedGameProps = { currentDeckName, currentLevel, languageToLearn, levels };

    const decrementGameStars = (): void => {
        setGameStars((prev) => {
            const newStarVal = prev - 1;
            return isStar(newStarVal) ? newStarVal : 0;
        });
    };

    const updateStars = (setState: Dispatch<SetStateAction<number>>): void => {
        setState((prev) => {
            if (gameStars > 0 && prev >= 1) {
                decrementGameStars();
            }
            return prev < 1 ? prev + 1 : 0;
        });
    };

    const resetCurrGame = (): void => {
        setGameStars(INITIAL_GAME_STARS);
        setHelpClicks(INITIAL_CLICKS);
        setChallengeHelpClicks(INITIAL_CLICKS);
        setWrongChoiceClicks(INITIAL_CLICKS);
    };

    const handleCardTap = (cardText: string): void => {
        // prevents over-selecting cards
        if (streak <= 0) {
            return;
        }

        const isCorrectChoice = cardText === currCardToChoose?.cardText;
        const isLastCard = streak <= 1;
        setSpeechCount(0);

        if (isCorrectChoice && isLastCard) {
            setIsClosersOpen(true);
        } else if (isCorrectChoice) {
            handleCorrectCardChoice();
        } else {
            // Incorrect choice
            updateStars(setWrongChoiceClicks);
            resetGame();
        }
    };

    const endCurrentGamePlay = (): void => {
        if (isClosersOpen) {
            const currentLevelStars: Stars = levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
            const newStars: Stars = gameStars > currentLevelStars ? gameStars : currentLevelStars;

            setTimeout(() => {
                handleGameOver(newStars);
                resetCurrGame();
            }, COMMENCEMENT_SPEECH_BUFFER);
        }
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleDeck = (): void => setCurrentDeck(deckShuffle(currentDeck));

    const createGameDeck = (chosenDeck: Deck): IGameCard[] => {
        return decks[chosenDeck].map(({ id, image, languages }) => ({
            id,
            image,
            cardText: languages[languageToLearn],
            isFlipped: false,
        }));
    };

    const setCurrentGameDeck = (): void => {
        const updatedDeck: IGameCard[] = createGameDeck(currentDeckName);
        setCurrentDeck(updatedDeck);
    };

    const shuffleDeckAndReset = (): void => {
        shuffleDeck();
        resetStreak();
    };

    const setRandomRequestIdx = (): void => {
        const randomIdx: number = getRandomIdx(requests.length);
        setRequestIdx(randomIdx);
    };

    const determineNextCard = (): void => {
        const currentAvailableCards: IGameCard[] = currentDeck.map((c) => (c.isFlipped ? null : c)).filter((c): c is IGameCard => !!c);

        if (currentAvailableCards.length) {
            const newCardToChoose: IGameCard = getRandomArrayElement(currentAvailableCards);

            requests.length > 1 && setRandomRequestIdx();
            setCurrCardToChoose(newCardToChoose);
        }
    };

    const resetGame = (): void => {
        shuffleDeckAndReset();
    };

    const handleCorrectCardChoice = (): void => {
        // console.log('handleCorrectCardChoice');
        const randomChar: ICharacter = getRandomArrayElement(characters);

        determineNextCard();
        decrementStreak();
        setSpeaker(randomChar);
    };

    const handleGameOver = (stars: Stars): void => {
        updateLevel(stars);
        decrementStreak();
        resetGame();

        setTimeout(() => router.replace(ScreenName.GameOver), 100);
    };

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; i > LEVEL_MIN; i--) {
            const levelToAddIdx: number = currentLevel - i;
            const newRequests: ISentenceParts[] = levels[levelToAddIdx] ?? [];
            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };
    
    const updateLevelRequests = (): void => {
        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(currSentenceParts);
        }
    };

    // ????
    useEffect(() => {
        setCurrentGameDeck();
    }, []);

    useEffect(() => {
        updateLevelRequests();
    }, [currentLevel]);

    useEffect(() => {
        determineNextCard();
    }, [currentDeck]);

    useEffect(() => {
        const shouldDecrementStarsForBubbleClicks = speechCount === 3 && isChallengeLevel && gameStars > 0;

        if (shouldDecrementStarsForBubbleClicks) {
            updateStars(setChallengeHelpClicks);
        }
    }, [speechCount]);

    useEffect(() => {
        endCurrentGamePlay();
    }, [isClosersOpen]);

    return { 
        currentDeck,
        setCurrentGameDeck,
        streak,
        speaker,
        currCardToChoose,
        resetGame,
        requests,
        requestIdx,
        handleGameOver,
        handleCorrectCardChoice,
        updateStars,
        setHelpClicks,
        handleCardTap,
        request,
        isClosersOpen,
        speechCount,
    };
};

export function useGameContext(): IGameContext {
    return useContext(GameContext);
}

export function ProvideGameContext({ children }): ReactElement {
    const contextValue: IGameContext = useProvideGame();
    return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
}
