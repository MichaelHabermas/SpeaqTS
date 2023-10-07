import * as Localization from 'expo-localization';
import { I18n } from 'i18n-js';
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
import { ILevelParts } from '../../ts/interfaces/ILevelParts';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Level } from '../../ts/types';
import { constructAudioFileKey } from '../../utils/appStorage/memoryStorageUtils';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { createLevelOptions, deckShuffle, getRandomIdx } from '../../utils/gameLogic';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { de } from '../../utils/translations/locales/de';
import { en } from '../../utils/translations/locales/en';
import { es } from '../../utils/translations/locales/es';
import { fr } from '../../utils/translations/locales/fr';
import { it } from '../../utils/translations/locales/it';
import { ru } from '../../utils/translations/locales/ru';

const AppContext = createContext<IAppContext>({} as IAppContext);

const defaultCurrCardToChoose: ICardChoice = {
    cardText: '',
    cardIndex: 0,
};

interface IAudioFetchBody {
    table_name: string;
    audio_key: string;
}

type TranslationCodes = 'en' | 'es' | 'de' | 'fr' | 'it' | 'ru';

const translationMap: Record<Language, TranslationCodes> = {
    [Language.English]: 'en',
    [Language.Spanish]: 'es',
    [Language.German]: 'de',
    [Language.French]: 'fr',
    [Language.Italian]: 'it',
    [Language.Russian]: 'ru',
};

const i18n: I18n = new I18n({ de, en, es, fr, it, ru });

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);
    const { userProfile, gameSettings, currentDeck, deckOptions, levelOptions } = appData;

    const { currentDeckName, currentGame, currentLevel } = appData.gameSettings;
    const { languageToLearn, userLanguage } = appData.userProfile;
    const isProfileCreated: boolean = !!languageToLearn;
    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const currLvl: number = currentLevel ?? LEVEL_MIN;

    // TODO: Refactor to gameContext?
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLevelsByLang: Level = languageLevels[currLearningLanguage];
    const level: ILevelParts = currLevelsByLang[currLvl];
    
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    const [deckInPlay, setDeckInPlay] = useState<ICard[]>(currentDeck);

    const isGameInPlay = useRef<boolean>(false);

    // START TRANSLATIONS, TODO: move to separate file, or at least properly organize
    const loadedLocale = Localization.locale as TranslationCodes;
    const defaultLocale: TranslationCodes = Object.values(translationMap).includes(loadedLocale) ? loadedLocale : 'en';
    const [locale, setLocale] = useState<TranslationCodes>(defaultLocale); // Default language
    i18n.defaultLocale = locale;
    i18n.locale = locale;
    i18n.enableFallback = true;
    const updateLanguage = (newLanguage: Language): void => { setLocale(translationMap[newLanguage]); };
    const translate = (key: string): string => i18n.t(key);
    useEffect(() => {
        updateLanguage(userLanguage);
    }, [userLanguage]);
    // END TRANSLATIONS

    const constructAudioTableName = (): string => `${currentGame}_${languageToLearn}`;

    const fetchAudioJson = async (audioKey: string): Promise<string> => {
        const newAudioTableName = constructAudioTableName();
        const fetchBody: IAudioFetchBody = { table_name: newAudioTableName, audio_key: audioKey };

        if (currentGame && languageToLearn) {
            // const reqUri = 'http://10.0.2.2:5000/get_audio_data';
            const reqUri = 'http://192.168.1.207:5000/get_audio_data';
            const reqData = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(fetchBody),
                timeout: 30000,
            };

            const resp = await fetch(reqUri, reqData);
            const data = await resp.json();
            return data.audio_file[audioKey];
        } else {
            throw new Error('No audio data found');
        }
    };

    const checkForAudioFile = async (text: string, voiceId: PollyVoice): Promise<string | undefined> => {
        const fileKey: string = constructAudioFileKey(text, voiceId);
        return await fetchAudioJson(fileKey);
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
        const newLevelOptions: IGameLevel[] = createLevelOptions(lang ?? languageToLearn);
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
        if (currentLevel) {
            appDataDispatch({
                type: AppDataActionType.IncrementGameLevel,
                payload: currentLevel + 1,
            });
        } else {
            console.warn('Game level is not set');
        }
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleDeck = (): void => {
        setDeckInPlay(deckShuffle(currentDeck));
    };

    const shuffleDeckAndReset = (): void => {
        shuffleDeck();
        setRemainingCardIdxs(FULL_DECK_INDICES);
        resetStreak();
    };

    const setRandomRequestIdx = (): void => {
        const randomIdx: number = getRandomIdx(requests.length) ?? 0;
        
        setRequestIdx(randomIdx);
    };

    const determineNextCard = (deckIndices?: number[]): void => {
        const currIndices: number[] = deckIndices ?? remainingCardIdxs;
        const numOfCards: number = currIndices?.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : currIndices[randomIdx];
        const newCardText: string = deckInPlay[randomCardIdx]?.languages[currLearningLanguage] ?? '';

        requests.length > 0 && setRandomRequestIdx();
        setRemainingCardIdxs(currIndices.filter((num) => num !== randomCardIdx));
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
        
    /**
     * EFFECTS
     */
    // Load app data on init app
    useEffect(() => {
        const fetchData = async (): Promise<void> => {
            const storedState: IAppData | null = await retrieveAppDataFromStorage();
            
            if (storedState && shouldUpdateAppData(storedState)) {
                updateAppData(storedState);
            }
        };
      
        fetchData().then(() => {
            resetGame();
        });
    }, []);

    // Save app data to storage on app data change
    useEffect(() => {
        const fetchAppData = async (): Promise<void> => {
            const storedState: IAppData | null = await retrieveAppDataFromStorage();
            
            if (shouldUpdateAppData(storedState)) {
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
    }, [currentDeckName]);

    useEffect(() => {
        setDeckInPlay(currentDeck);
    }, [currentDeck]);

    useEffect(() => {
        determineNextCard();
    }, [deckInPlay]);

    return {
        // app (maybe)
        userProfile,
        isProfileCreated,
        resetProfile,
        resetLevelOptions,
        updateUserProfile,
        checkForAudioFile,

        // game (maybe)
        gameSettings,
        incrementGameLevel,
        deckInPlay,
        deckOptions,
        handleDeckSelection,
        levelOptions,
        handleLevelSelection,
        isGameInPlay,

        fetchAudioJson,
        streak,
        speaker,
        currCardToChoose,
        resetGame,
        requests,
        requestIdx,
        handleGameOver,
        handleCorrectCardChoice,
        currLearningLanguage,

        updateLanguage,
        t: translate
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): JSX.Element {
    const contextValue: IAppContext = useProvideApp();
    return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
