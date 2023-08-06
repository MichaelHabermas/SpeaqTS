import { isEqual } from 'lodash';
import { createContext, useContext, useEffect, useReducer, useState } from 'react';

import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { retrieveAppDataFromStorage } from './storage/retrieveStateFromStorage';
import { saveAppDataToStorage } from './storage/saveStateToStorage';
import { getAudioData } from '../../data/audio_data';
import { characters, languageLevels } from '../../data/base_data';
import { Navigation } from '../../screens/screenTypes';
import { DeckName } from '../../ts/enums/DeckName';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { ILevelParts } from '../../ts/interfaces/ILevelParts';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { constructAudioFileKey } from '../../utils/appStorage/memoryStorageUtils';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { createLevelOptions, getRandomIdx } from '../../utils/gameLogic';
import { PollyVoice } from '../../utils/polly/PollyVoice';

const AppContext = createContext<IAppContext>({} as IAppContext);

const defaultCurrCardToChoose: ICardChoice = {
    cardText: '',
    cardIndex: 0,
};

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);
    const { userProfile, gameSettings, currentDeck, deckOptions, levelOptions } = appData;

    const isProfileCreated = !!userProfile.languageToLearn;
    const currLearningLanguage: Language = userProfile.languageToLearn ?? Language.English;
    const currLvl: number = gameSettings.currentLevel ?? LEVEL_MIN;

    // TODO: Refactor to gameContext?
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLevelsByLang = languageLevels[currLearningLanguage];
    const level: ILevelParts = currLevelsByLang[currLvl];
    
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);

    const audioData = getAudioData(userProfile.languageToLearn);

    const checkForAudioFile = (text: string, voiceId: PollyVoice): string | undefined => {
        const fileKey: string = constructAudioFileKey(text, voiceId);
        return audioData[fileKey];
    };

    const updateAppData = (newAppData: IAppData): void => {
        appDataDispatch({
            type: AppDataActionType.SetAppData,
            payload: newAppData,
        });
    };
    
    const handleLevelSelection = (level: number): void => {
        const updatedLevels: IGameLevel[] = levelOptions.map((levelOption) => levelOption.level === level
            ? { ...levelOption, isSelected: true }
            : { ...levelOption, isSelected: false },
        );

        appDataDispatch({
            type: AppDataActionType.UpdateGameLevel,
            payload: {
                currentLevel: level,
                levelOptions: updatedLevels,
            },
        });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({
            type: AppDataActionType.UpdateLevelOptions,
            payload: updatedLevels,
        });
    };

    const resetLevelOptions = (lang: Language | null = null): void => {
        const newLevelOptions: IGameLevel[] = createLevelOptions(lang ?? userProfile.languageToLearn);
        updateLevelOptions(newLevelOptions);
    };

    const handleDeckSelection = (deckName: DeckName): void => {
        const updatedDeckOptions = deckOptions.map((deckOption) => deckOption.name === deckName
            ? { ...deckOption, isSelected: true }
            : { ...deckOption, isSelected: false },
        );

        appDataDispatch({
            type: AppDataActionType.UpdateDeckSelection,
            payload: {
                currentDeckName: deckName,
                deckOptions: updatedDeckOptions
            },
        });
    };

    const resetProfile = (): void => {
        appDataDispatch({
            type: AppDataActionType.ResetProfile,
        });
        resetLevelOptions();
    };
    
    const incrementGameLevel = (): void => {
        if (gameSettings.currentLevel) {
            appDataDispatch({
                type: AppDataActionType.IncrementGameLevel,
                payload: gameSettings.currentLevel + 1,
            });
        } else {
            console.warn('Game level is not set');
        }
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleDeck = (): void => {
        appDataDispatch({
            type: AppDataActionType.ShuffleDeck,
        });
    };

    const shuffleDeckAndReset = (): void => {
        shuffleDeck();
        setRemainingCardIdxs(FULL_DECK_INDICES);
        resetStreak();
    };

    const determineNextCard = (): void => {
        const numOfCards: number = remainingCardIdxs.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : remainingCardIdxs[randomIdx];

        setRemainingCardIdxs((prev) => prev.filter((num) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx]?.languages[currLearningLanguage] ?? '',
            cardIndex: randomCardIdx,
        });
    };

    const resetGame = (): void => {
        shuffleDeckAndReset();
        determineNextCard();
    };

    const handleCorrectCardChoice = (): void => {
        const randomChar: ICharacter = characters[getRandomIdx(characters.length)];
        
        determineNextCard();
        decrementStreak();
        setSpeaker(randomChar);
    };

    const setBubbleText = (): void => {
        if (streak >= 0) {
            setCurrCardToChoose((prev) => ({
                ...prev,
                cardText: currentDeck[prev.cardIndex]?.languages[currLearningLanguage] ?? '',
            }));
        }
    };

    const handleGameOver = (navigation: Navigation): void => {
        decrementStreak();
        resetGame();
        setTimeout(() => navigation.navigate(ScreenName.GameOver), 500);
    };

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; i > LEVEL_MIN; i--) {
            const levelToAddIdx: string = ((currLvl ?? CHALLENGE_LEVEL_MULTIPLE) - i).toString();
            const level: ILevelParts | undefined = currLevelsByLang[levelToAddIdx];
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
        if (gameSettings.currentDeckName) {
            appDataDispatch({
                type: AppDataActionType.UpdateCurrDeck,
                payload: appData.decks[gameSettings.currentDeckName].deck
            });
        }
    };

    const updateUserProfile = (newProfile: IUserProfile): void => {
        appDataDispatch({
            type: AppDataActionType.UpdateUserProfile,
            payload: newProfile,
        });
    };
        
    /**
     * EFFECTS
     */
    useEffect(() => {
        const fetchData = async (): Promise<void> => {
            const storedState = await retrieveAppDataFromStorage();
            if (storedState) {
                updateAppData(storedState);
            }
        };
      
        fetchData().then(() => {
            resetGame();
        });
    }, []);

    useEffect(() => {
        const fetchAppData = async (): Promise<void> => {
            const storedState = await retrieveAppDataFromStorage();
            if (!isEqual(appData, storedState)) {
                saveAppDataToStorage(appData);
            }
        };
        fetchAppData();
    }, [appData]);

    useEffect(() => {
        updateLevelRequests();
    }, [currLvl]);

    useEffect(() => {
        updateCurrDeck();
    }, [gameSettings.currentDeckName]);

    /**
     * Game Play Effects
     */
    useEffect(() => {
        setRequestIdx(getRandomIdx(requests.length));
    }, [currCardToChoose?.cardText]);

    useEffect(() => {
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    return {
        // app (maybe)
        userProfile,
        isProfileCreated,
        resetProfile,
        resetLevelOptions,
        updateUserProfile,
        audioData,
        checkForAudioFile,

        // game (maybe)
        gameSettings,
        incrementGameLevel,
        currentDeck,
        deckOptions,
        handleDeckSelection,
        levelOptions,
        handleLevelSelection,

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
