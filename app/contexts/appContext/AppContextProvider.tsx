import React, { createContext, useContext, useEffect, useState } from 'react';

import {
    DeckName,
    Games,
    Gender,
    IAppContext,
    ICard,
    IGameDeck,
    IGameLevel,
    IGameSettings,
    IUserProfile,
    Language,
} from './IAppContext';
// import { useStyles } from '../../styles/config/styles';
import { decks, languageLevels } from '../../test_data';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
    // const [state, dispatch] = useReducer(appReducer, {});

    // TODO: get rid of this, do locally
    // const styles = useStyles();

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: Language.English, // TODO: make Translator and change this
        languageToLearn: null,
    };

    const defaultGameSettings: IGameSettings = {
        currentGame: Games.MatchAndMemory,
        currentLevel: null,
        currentDeckName: null,
    };

    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const [gameSettings, setGameSettings] = useState<IGameSettings>(defaultGameSettings);
    const [currentDeck, setCurrentDeck] = useState<ICard[]>([]);
    const [deckOptions, setDeckOptions] = useState<IGameDeck[]>([]);
    const [levelOptions, setLevelOptions] = useState<IGameLevel[]>([]);

    const deckOptionsArray: string[] = Object.keys(DeckName);
    const isProfileCreated = !!userProfile.languageToLearn;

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

    const createLevelOptions = (): IGameLevel[] => {
        const currLevelOptions: IGameLevel[] = [];
        if (!userProfile.languageToLearn) {
            return currLevelOptions;
        }
        let levelIndex = 1;
        while (languageLevels[userProfile.languageToLearn].levels[levelIndex]) {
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
        setLevelOptions(
            levelOptions.map((levelOption) =>
                levelOption.level === level
                    ? { ...levelOption, isSelected: true }
                    : { ...levelOption, isSelected: false },
            ),
        );
        setGameSettings({ ...gameSettings, currentLevel: level });
    };

    const handleDeckSelection = (deckName: DeckName): void => {
        setDeckOptions(
            deckOptions.map((deckOption) =>
                deckOption.name === deckName
                    ? { ...deckOption, isSelected: true }
                    : { ...deckOption, isSelected: false },
            ),
        );
        setGameSettings({ ...gameSettings, currentDeckName: deckName });
    };

    const resetProfile = (): void => {
        setUserProfile(defaultUserProfile);
        setGameSettings(defaultGameSettings);
    };

    const increaseLevel = (): void => {
        /**
         * TODO: prevent from going over maximum. Need to setup:
         * a maximum level
         * a final level, Sandbox
         * (challenge levels?)
         **/
        if (gameSettings.currentLevel) {
            setGameSettings({
                ...gameSettings,
                currentLevel: gameSettings.currentLevel++,
            });
        }
    };

    return {
        // app (maybe)
        // styles,
        userProfile,
        setUserProfile,
        defaultUserProfile,
        isProfileCreated,
        resetProfile,

        // game (maybe)
        gameSettings,
        setGameSettings,
        increaseLevel,
        currentDeck,
        setCurrentDeck,
        deckOptions,
        setDeckOptions,
        handleDeckSelection,
        levelOptions,
        setLevelOptions,
        handleLevelSelection,
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): JSX.Element {
    const fact: IAppContext = useProvideApp();
    return <AppContext.Provider value={fact}>{children}</AppContext.Provider>;
}
