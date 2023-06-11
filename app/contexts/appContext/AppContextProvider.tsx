import React, { createContext, useContext, useEffect, useState } from 'react';

import { IAppContext } from './IAppContext';
import { Navigation } from '../../screens/screenTypes';
import { characters, decks, languageLevels } from '../../test_data';
import { DeckName } from '../../ts/enums/DeckName';
import { Games } from '../../ts/enums/Games';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { ICard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { ILevelParts } from '../../ts/interfaces/ILevelParts';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic';

const AppContext = createContext<IAppContext>({} as IAppContext);

const defaultUserProfile: IUserProfile = {
    gender: Gender.Female,
    userLanguage: Language.English, // TODO: make Translator and change this
    languageToLearn: null,
};

const defaultGameSettings: IGameSettings = {
    currentGame: Games.MatchAndMemory,
    currentLevel: 1,
    currentDeckName: null,
};

const defaultCurrCardToChoose: ICardChoice = {
    cardText: '',
    cardIndex: 0,
};

const useProvideApp = (): IAppContext => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const [gameSettings, setGameSettings] = useState<IGameSettings>(defaultGameSettings);
    const [currentDeck, setCurrentDeck] = useState<ICard[]>([]);
    const [deckOptions, setDeckOptions] = useState<IGameDeck[]>([]);
    const [levelOptions, setLevelOptions] = useState<IGameLevel[]>([]);

    // TODO: Refactor to gameContext
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLanguage: Language = userProfile.languageToLearn ?? Language.English;
    const currLvl: number = gameSettings.currentLevel ?? LEVEL_MIN;
    const currLevelsByLang = languageLevels[currLanguage];
    const level: ILevelParts = currLevelsByLang[currLvl];
    const isProfileCreated = !!userProfile.languageToLearn;
    
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);

    const createLevelOptions = (): IGameLevel[] => {
        const currLevelOptions: IGameLevel[] = [];
        if (!userProfile.languageToLearn) {
            return currLevelOptions;
        }

        const languageLevel = languageLevels[userProfile.languageToLearn];
        let levelIndex = 1;

        while (languageLevel[levelIndex]) {
            currLevelOptions.push({
                level: levelIndex,
                unlocked: true,
                completed: false,
                isSelected: false,
            });
            levelIndex++;
        }
        return currLevelOptions;
    };

    const createDeckOptions = (): IGameDeck[] => {
        const deckOptionsArray: string[] = Object.keys(DeckName);
        const currDeckOptions: IGameDeck[] = [];
        
        deckOptionsArray.forEach((deckOption) => {
            currDeckOptions.push({
                name: DeckName[deckOption],
                unlocked: true,
                completed: false,
                isSelected: false,
            });
        });
        return currDeckOptions;
    };

    const handleLevelSelection = (level: number): void => {
        setLevelOptions((prev) => prev.map((levelOption) => levelOption.level === level
            ? { ...levelOption, isSelected: true }
            : { ...levelOption, isSelected: false },
        ));

        setGameSettings({ ...gameSettings, currentLevel: level });
    };

    const handleDeckSelection = (deckName: DeckName): void => {
        setDeckOptions((prev) => prev.map((deckOption) => deckOption.name === deckName
            ? { ...deckOption, isSelected: true }
            : { ...deckOption, isSelected: false },
        ));

        setGameSettings({ ...gameSettings, currentDeckName: deckName });
    };

    const resetProfile = (): void => {
        setUserProfile(defaultUserProfile);
        setGameSettings(defaultGameSettings);
    };
    
    /**
     * TODO: prevent from going over maximum. Need to setup:
     * 1. a maximum level
     * 2. a final level, Sandbox
     **/
    const incrementGameLevel = (): void => {
        if (gameSettings.currentLevel) {
            setGameSettings((prev) => ({
                ...prev,
                currentLevel: prev.currentLevel + 1,
            }));
        }
    };

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setRemainingCardIdxs(FULL_DECK_INDICES);
        resetStreak();
    };

    const determineNextCard = (): void => {
        const numOfCards: number = remainingCardIdxs.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : remainingCardIdxs[randomIdx];

        setRemainingCardIdxs((prev) => prev.filter((num) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx]?.languages[currLanguage] ?? '', // PROBLEM
            cardIndex: randomCardIdx,
        });
    };

    const resetGame = (): void => {
        shuffleAndSet();
        determineNextCard();
    };

    const handleCorrectCardChoice = (): void => {
        const randomChar: ICharacter = characters[getRandomIdx(characters.length)];
        
        determineNextCard();
        decrementStreak();
        setSpeaker(randomChar);
    };

    const setBubbleText = (): void => { // LOOK AT ME
        if (streak >= 0) {
            setCurrCardToChoose((prev) => ({
                ...prev,
                cardText: currentDeck[prev.cardIndex]?.languages[currLanguage] ?? '',
            }));
        }
    };

    // this may be a thing
    const handleGameOver = (navigation: Navigation): void => {
        decrementStreak();
        resetGame();
        setTimeout(() => navigation.navigate(ScreenName.GameOver), 500);
    };

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; LEVEL_MIN > 1; i--) {
            const levelToAddIdx: string = ((currLvl ?? CHALLENGE_LEVEL_MULTIPLE) - i).toString();
            const level: ILevelParts = currLevelsByLang[levelToAddIdx];
            const newRequests: ISentenceParts[] = level.sentences;
            
            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };
        
    /**
     * USE EFFECTS
     */

    useEffect(() => {
        resetGame();
    }, []);

    useEffect(() => {
        setRequestIdx(getRandomIdx(requests.length));
    }, [currCardToChoose?.cardText]);

    useEffect(() => {
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    useEffect(() => {
        // handles challenge levels
        const isChallengeLevel: boolean = !!currLvl && currLvl % CHALLENGE_LEVEL_MULTIPLE === 0;
 
        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(level.sentences);
        }
    }, [currLvl]);

    useEffect(() => {
        setLevelOptions(createLevelOptions());
        setDeckOptions(createDeckOptions());
    }, []);

    useEffect(() => {
        setLevelOptions(createLevelOptions());
    }, [userProfile.languageToLearn]);

    useEffect(() => {
        if (gameSettings.currentDeckName) {
            setCurrentDeck(decks[gameSettings.currentDeckName].deck);
        }
    }, [gameSettings.currentDeckName]);

    return {
        // app (maybe)
        userProfile,
        setUserProfile,
        defaultUserProfile,
        isProfileCreated,
        resetProfile,

        // game (maybe)
        gameSettings,
        setGameSettings,
        incrementGameLevel,
        currentDeck,
        setCurrentDeck,
        deckOptions,
        setDeckOptions,
        handleDeckSelection,
        levelOptions,
        setLevelOptions,
        handleLevelSelection,

        streak,
        speaker,
        currCardToChoose,
        resetGame,
        requests,
        requestIdx,
        handleGameOver,
        handleCorrectCardChoice,
        currLanguage,
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): JSX.Element {
    const contextValue: IAppContext = useProvideApp();
    return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
