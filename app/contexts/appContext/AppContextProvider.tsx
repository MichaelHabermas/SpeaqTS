import { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';

import { AppDataActionType, IDeckSelectionUpdate, IGameLevelUpdate } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { characters } from '../../data/characters';
import { language_levels } from '../../data/language_levels';
import { Navigation } from '../../screens/screenTypes';
import { Deck } from '../../ts/enums/Deck';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { ICard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel, Stars } from '../../ts/interfaces/IGameLevel';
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

    const { userProfile, gameSettings, gameData, deckOptions, levelOptions } = appData;
    const { currentDeckName, currentGame, currentLevelNumber } = gameSettings;
    const { currentDeck, levels } = gameData;
    const { languageToLearn } = userProfile;

    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const currLvlNum: number = currentLevelNumber ?? LEVEL_MIN;

    // TODO: Refactor to gameContext?
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currentLevel: ISentenceParts[] = levels?.[currLvlNum] ?? [];

    const [remainingCardIndexes, setRemainingCardIndexes] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>({ cardText: '', cardIndex: 0 });
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(currentLevel);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    const [deckInPlay, setDeckInPlay] = useState<ICard[]>(currentDeck);

    const isProfileCreated: boolean = !!languageToLearn;
    const isGameInPlay = useRef<boolean>(false);

    const handleLevelSelection = (level: number): void => {
        const updatedLevels: IGameLevel[] = levelOptions.map((levelOption) => levelOption.level === level
            ? { ...levelOption, isSelected: true }
            : { ...levelOption, isSelected: false },
        );

        const gameLevelUpdate: IGameLevelUpdate = { currentLevelNumber: level, levelOptions: updatedLevels };
        appDataDispatch({ type: AppDataActionType.UpdateGameLevel, payload: gameLevelUpdate });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({ type: AppDataActionType.UpdateLevelOptions, payload: updatedLevels });
    };

    const createDefaultLevelOptions = (): IGameLevel[] => {
        if (!languageToLearn) {
            return [];
        }

        const currLevelOptions: IGameLevel[] = [];
        const languageLevel: Levels = language_levels[currentGame][languageToLearn];
        const levelOptionsArray: number[] = keysOf(languageLevel);

        levelOptionsArray.forEach((level) => {
            currLevelOptions.push({
                level,
                unlocked: level === 1,
                completed: false,
                isSelected: false,
                stars: 0,
            });
        });
        return currLevelOptions;
    };

    const resetLevelOptions = (): void => {
        const newLevelOptions: IGameLevel[] = createDefaultLevelOptions();
        updateLevelOptions(newLevelOptions);
    };

    const handleDeckSelection = (deckName: Deck): void => {
        const updatedDeckOptions: IGameDeck[] = deckOptions.map((deckOption) => deckOption.name === deckName
            ? { ...deckOption, isSelected: true }
            : { ...deckOption, isSelected: false },
        );

        const updatedDeckSelection: IDeckSelectionUpdate = { currentDeckName: deckName, deckOptions: updatedDeckOptions };
        appDataDispatch({ type: AppDataActionType.UpdateDeckSelection, payload: updatedDeckSelection });
    };

    const resetProfile = (): void => {
        appDataDispatch({ type: AppDataActionType.ResetProfile });
    };

    const incrementGameLevel = (): void => {
        if (currentLevelNumber) {
            appDataDispatch({ type: AppDataActionType.IncrementGameLevel, payload: currentLevelNumber + 1 });
        } else {
            throw new Error('Cannot increment game level: Game level is not set');
        }
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleDeck = (): void => setDeckInPlay(deckShuffle(currentDeck));

    const shuffleDeckAndReset = (): void => {
        shuffleDeck();
        setRemainingCardIndexes(FULL_DECK_INDICES);
        resetStreak();
    };

    const setRandomRequestIdx = (): void => {
        const randomIdx: number = getRandomIdx(requests.length) ?? 0;

        setRequestIdx(randomIdx);
    };

    const determineNextCard = (deckIndices?: number[]): void => {
        const currIndices: number[] = deckIndices ?? remainingCardIndexes;
        const numOfCards: number = currIndices?.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : currIndices[randomIdx];
        const newCardText: string = deckInPlay[randomCardIdx]?.languages[currLearningLanguage] ?? '';

        requests.length > 0 && setRandomRequestIdx();
        setRemainingCardIndexes(currIndices.filter((num) => num !== randomCardIdx));
        setCurrCardToChoose({ cardText: newCardText, cardIndex: randomCardIdx });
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
            if (currLvlNum === lvl.level) {
                // same level
                return { ...lvl, stars, completed: stars === 3 };
            } else if (currLvlNum + 1 === lvl.level) {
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
            const levelToAddIdx: number = ((currLvlNum ?? CHALLENGE_LEVEL_MULTIPLE) - i);
            const newRequests: ISentenceParts[] = levels?.[levelToAddIdx] ?? [];

            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };

    const updateLevelRequests = (): void => {
        const isChallengeLevel: boolean = !!currLvlNum && currLvlNum % CHALLENGE_LEVEL_MULTIPLE === 0;

        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(currentLevel);
        }
    };

    const updateCurrDeck = (): void => {
        if (currentDeckName) {
            appDataDispatch({ type: AppDataActionType.UpdateCurrDeck, payload: appData.decks[currentDeckName].deck });
        }
    };

    const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateUserProfile, payload: { ...userProfile, ...profileUpdate } });
    };

    const resetLevels = (): void => {
        appDataDispatch({ type: AppDataActionType.ResetLevels });
    };

    const setAppData = (newAppData: IAppData): void => {
        appDataDispatch({ type: AppDataActionType.SetAppData, payload: newAppData });
    };

    useStorage({ appData, setAppData, resetGame });

    useEffect(() => {
        updateLevelRequests();
    }, [currLvlNum]);

    useEffect(() => {
        updateCurrDeck();
    }, [currentDeckName]);

    useEffect(() => {
        setDeckInPlay(currentDeck);
    }, [currentDeck]);

    useEffect(() => {
        determineNextCard();
    }, [deckInPlay]);

    useEffect(() => {
        console.log('userProfile.languageToLearn', userProfile.languageToLearn);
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
        deckInPlay,
        deckOptions,
        handleDeckSelection,
        levelOptions,
        handleLevelSelection,
        isGameInPlay,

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
