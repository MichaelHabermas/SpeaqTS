import { isEqual } from 'lodash';
import { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';

import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { retrieveAppDataFromStorage } from './storage/retrieveStateFromStorage';
import { saveAppDataToStorage } from './storage/saveStateToStorage';
import { characters, languageLevels } from '../../data/base_data';
import { Navigation } from '../../screens/screenTypes';
import { DeckName } from '../../ts/enums/DeckName';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { ICard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { ILevel } from '../../ts/interfaces/ILevel';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Level } from '../../ts/types';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

    const { userProfile, gameSettings, currentDeck, deckOptions, levelOptions } = appData;
    const { currentDeckName, currentGame, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const currLvl: number = currentLevel ?? LEVEL_MIN;

    // TODO: Refactor to gameContext?
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLevelsByLang: Level = languageLevels[currentGame][currLearningLanguage];
    const level: ILevel = currLevelsByLang[currLvl];

    const [remainingCardIndexes, setRemainingCardIndexes] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>({ cardText: '', cardIndex: 0 });
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    const [deckInPlay, setDeckInPlay] = useState<ICard[]>(currentDeck);

    const isProfileCreated: boolean = !!languageToLearn;
    const isGameInPlay = useRef<boolean>(false);

    const updateAppData = (newAppData: IAppData | null): void => {
        if (newAppData && shouldUpdateAppData(newAppData)) {
            appDataDispatch({
                type: AppDataActionType.SetAppData,
                payload: newAppData,
            });
        }
    };

    const handleLevelSelection = (level: number): void => {
        const updatedLevels: IGameLevel[] = levelOptions.map((levelOption) => levelOption.level === level
            ? { ...levelOption, isSelected: true }
            : { ...levelOption, isSelected: false },
        );

        appDataDispatch({
            type: AppDataActionType.UpdateGameLevel,
            payload: { currentLevel: level, levelOptions: updatedLevels },
        });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({
            type: AppDataActionType.UpdateLevelOptions,
            payload: updatedLevels,
        });
    };

    const createLevelOptions = (): IGameLevel[] => {
        if (!languageToLearn) {
            return [];
        }

        const currLevelOptions: IGameLevel[] = [];
        const languageLevel: Level = languageLevels[currentGame][languageToLearn];
        const levelOptionsArray: string[] = Object.keys(languageLevel);

        levelOptionsArray.forEach((level) => {
            currLevelOptions.push({
                level: Number(level),
                unlocked: true,
                completed: false,
                isSelected: false,
            });
        });
        return currLevelOptions;
    };

    const resetLevelOptions = (): void => {
        const newLevelOptions: IGameLevel[] = createLevelOptions();
        updateLevelOptions(newLevelOptions);
    };

    const handleDeckSelection = (deckName: DeckName): void => {
        const updatedDeckOptions = deckOptions.map((deckOption) => deckOption.name === deckName
            ? { ...deckOption, isSelected: true }
            : { ...deckOption, isSelected: false },
        );

        appDataDispatch({
            type: AppDataActionType.UpdateDeckSelection,
            payload: { currentDeckName: deckName, deckOptions: updatedDeckOptions },
        });
    };

    const resetProfile = (): void => {
        appDataDispatch({
            type: AppDataActionType.ResetProfile,
        });
        resetLevelOptions();
    };

    const incrementGameLevel = (): void => {
        if (currentLevel) {
            appDataDispatch({
                type: AppDataActionType.IncrementGameLevel,
                payload: currentLevel + 1,
            });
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

    const handleGameOver = (navigation: Navigation): void => {
        isGameInPlay.current = false;
        decrementStreak();
        resetGame();
        setTimeout(() => navigation.navigate(ScreenName.GameOver), 500);
    };

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; i > LEVEL_MIN; i--) {
            const levelToAddIdx: string = ((currLvl ?? CHALLENGE_LEVEL_MULTIPLE) - i).toString();
            const level: ILevel | undefined = currLevelsByLang[levelToAddIdx];
            const newRequests: ISentenceParts[] = level?.sentences ?? [];

            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };

    const updateLevelRequests = (): void => {
        const isChallengeLevel: boolean = !!currLvl && currLvl % CHALLENGE_LEVEL_MULTIPLE === 0;

        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(level.sentences);
        }
    };

    const updateCurrDeck = (): void => {
        if (currentDeckName) {
            appDataDispatch({
                type: AppDataActionType.UpdateCurrDeck,
                payload: appData.decks[currentDeckName].deck
            });
        }
    };

    const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => {
        appDataDispatch({
            type: AppDataActionType.UpdateUserProfile,
            payload: { ...userProfile, ...profileUpdate },
        });
    };

    const shouldUpdateAppData = (storedState: IAppData | null): boolean => !isEqual(appData, storedState);

    useEffect(() => {
        // Load app data on init app
        retrieveAppDataFromStorage()
            .then((storedState: IAppData | null) => updateAppData(storedState))
            .then(() => resetGame())
            .catch((e) => console.error('Error loading app data: ', e));
    }, []);

    useEffect(() => {
        // Save app data to storage on app data change
        retrieveAppDataFromStorage()
            .then((storedState: IAppData | null) => {
                if (shouldUpdateAppData(storedState)) {
                    saveAppDataToStorage(appData);
                }
            })
            .catch((e) => console.error('Error saving app data to storage: ', e));
    }, [appData]);

    useEffect(() => {
        updateLevelRequests();
    }, [currLvl]);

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
        resetLevelOptions();
    }, [userProfile]);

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
