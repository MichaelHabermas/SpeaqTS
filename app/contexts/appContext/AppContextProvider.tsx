import { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';

import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { characters } from '../../data/characters';
import { decks } from '../../data/decks';
import { language_levels } from '../../data/language_levels';
import { Navigation } from '../../screens/screenTypes';
import { Deck } from '../../ts/enums/Deck';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IGameCard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameLevel, Stars } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Levels } from '../../ts/types';
import { keysOf } from '../../ts/types/PickFromEnum';
import { useStorage } from '../../utils/appStorage/useStorage';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

    const { userProfile, gameSettings, levels, deckOptions, levelOptions } = appData;
    const { currentDeckName, currentGame, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const currLvl: number = currentLevel ?? LEVEL_MIN;

    // TODO: Refactor to gameContext?
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currSentenceParts: ISentenceParts[] = levels?.[currLvl] ?? [];

    const [remainingCardIndexes, setRemainingCardIndexes] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>({ cardText: '', cardIndex: 0 });
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(currSentenceParts);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    const [currentDeck, setCurrentDeck] = useState<IGameCard[]>([]);

    const isGameInPlay = useRef<boolean>(false);

    const isProfileCreated: boolean = !!languageToLearn;

    const resetProfile = (): void => {
        appDataDispatch({ type: AppDataActionType.FullDataReset });
    };

    const setAppData = (newAppData: IAppData): void => {
        appDataDispatch({ type: AppDataActionType.SetAppData, payload: newAppData });
    };

    const resetLevels = (): void => {
        appDataDispatch({ type: AppDataActionType.ResetLevels });
    };

    const updateGameSettings = (newSettings: Partial<IGameSettings>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateGameSettings, payload: newSettings });
    };

    const handleLevelSelection = (level: number): void => {
        updateGameSettings({ currentLevel: Number(level) });
    };

    const handleDeckSelection = (deckName: Deck): void => {
        updateGameSettings({ currentDeckName: deckName });
    };

    const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateUserProfile, payload: profileUpdate });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({ type: AppDataActionType.UpdateLevelOptions, payload: updatedLevels });
    };

    /** TODO: uncomment when second game implemented */
    // const handleGameSelection = (newGame: Game): void => {
    //     updateGameSettings({ currentGame: newGame });
    // };

    const incrementGameLevel = (): void => {
        if (!currentLevel) {
            throw new Error('Cannot increment game level: Game level is not set');
        }
        handleLevelSelection(currentLevel + 1);
    };

    const createDefaultLevelOptions = (): IGameLevel[] => {
        if (!languageToLearn) {
            return [];
        }

        const currLevelOptions: IGameLevel[] = [];
        const languageLevel: Levels = language_levels[currentGame][languageToLearn];
        const levelOptionsArray: string[] = keysOf(languageLevel);

        levelOptionsArray.forEach((level) => {
            currLevelOptions.push({
                level,
                unlocked: Number(level) === 1,
                completed: false,
                stars: 0,
            });
        });
        return currLevelOptions;
    };

    const resetLevelOptions = (): void => { // TODO: check the level reset, shouldnt happen every start of game

        const newLevelOptions: IGameLevel[] = createDefaultLevelOptions();
        updateLevelOptions(newLevelOptions);
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleDeck = (): void => setCurrentDeck(deckShuffle(currentDeck));

    function createGameDeck(chosenDeck: Deck): IGameCard[] {
        return decks[chosenDeck].map(({ id, image, languages }) => ({
            id,
            image,
            cardText: languages[currLearningLanguage],
            isFlipped: false,
        }));
    }

    const setCurrentGameDeck = (): void => {
        if (currentDeckName) {
            const updatedDeck: IGameCard[] = createGameDeck(currentDeckName);
            setCurrentDeck(updatedDeck);
        }
    };

    const shuffleDeckAndReset = (): void => {
        shuffleDeck();
        setRemainingCardIndexes(FULL_DECK_INDICES);
        resetStreak();
    };

    const setRandomRequestIdx = (): void => {
        const randomIdx: number = getRandomIdx(requests.length);
        setRequestIdx(randomIdx);
    };

    const determineNextCard = (deckIndices?: number[]): void => {
        const currIndices: number[] = deckIndices ?? remainingCardIndexes;
        const numOfCards: number = currIndices.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : currIndices[randomIdx];
        const newCardText: string | undefined = currentDeck[randomCardIdx]?.cardText;

        if (newCardText) {
            requests.length > 0 && setRandomRequestIdx();
            setRemainingCardIndexes(currIndices.filter((num) => num !== randomCardIdx));
            setCurrCardToChoose({ cardText: newCardText, cardIndex: randomCardIdx });
        }
    };

    const resetGame = (): void => {
        shuffleDeckAndReset();
    };

    const handleCorrectCardChoice = (): void => {
        const randomChar: ICharacter = characters[getRandomIdx(characters.length)];

        determineNextCard();
        decrementStreak();
        setSpeaker(randomChar);
    };

    const updateLevel = (stars: Stars): void => {
        const levelOptionsUpdate: IGameLevel[] = levelOptions.map((lvl) => {
            if (currLvl === Number(lvl.level)) {
                // same level
                return { ...lvl, stars, completed: stars === 3 }; // TODO: create and handle star system
            } else if (currLvl + 1 === Number(lvl.level)) {
                // level after
                return { ...lvl, unlocked: true };
            }
            // TODO: handle challenge level
            // TODO: handle Sandbox level
            return lvl;
        });

        updateLevelOptions(levelOptionsUpdate);
    };

    const handleGameOver = (navigation: Navigation): void => {
        isGameInPlay.current = false;
        updateLevel(3);
        decrementStreak();
        resetGame();
        setTimeout(() => navigation.navigate(ScreenName.GameOver), 500);
    };

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; i > LEVEL_MIN; i--) {
            const levelToAddIdx: number = ((currLvl ?? CHALLENGE_LEVEL_MULTIPLE) - i);
            const newRequests: ISentenceParts[] = levels?.[levelToAddIdx] ?? [];

            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };

    const updateLevelRequests = (): void => {
        const isChallengeLevel: boolean = !!currLvl && currLvl % CHALLENGE_LEVEL_MULTIPLE === 0;

        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(currSentenceParts);
        }
    };
    useStorage({ appData, setAppData, resetGame });

    useEffect(() => {
        updateLevelRequests();
    }, [currLvl]);

    useEffect(() => {
        determineNextCard();
    }, [currentDeck]);

    useEffect(() => {
        if (userProfile.languageToLearn) {
            resetLevelOptions();
            resetLevels();
        }
    }, [userProfile.languageToLearn]);

    return {
        // app (maybe)
        userProfile,
        isProfileCreated,
        resetProfile,
        updateUserProfile,

        // game (maybe)
        gameSettings,
        incrementGameLevel,
        currentDeck,
        deckOptions,
        handleDeckSelection,
        levelOptions,
        handleLevelSelection,
        isGameInPlay,
        setCurrentGameDeck,

        streak,
        speaker,
        currCardToChoose,
        resetGame,
        requests,
        requestIdx,
        handleGameOver,
        handleCorrectCardChoice,
        currLearningLanguage,
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): JSX.Element {
    const contextValue: IAppContext = useProvideApp();
    return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
