import React, { useEffect, useState } from 'react';

import { StyleSheetTypes, useStyles } from '../../styles/config/styles';
import { decks } from '../../test_data';
import AppContext from './appContext';
import {
    DeckName,
    Games,
    Gender,
    ICard,
    IGameDeck,
    IGameLevel,
    IGameSettings,
    IUserProfile,
    Language,
} from './IAppContext';

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const styles: { [p: string]: StyleSheetTypes } = useStyles();

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: Language.English,
        languageToLearn: null,
    };
    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const isProfileCreated = !!userProfile.languageToLearn;

    const defaultGameSettings: IGameSettings = {
        currentGame: Games.MatchAndMemory,
        currentLevel: 1,
        currentDeckName: DeckName.Numbers1,
    };
    const [gameSettings, setGameSettings] = useState(defaultGameSettings);
    const [currentDeck, setCurrentDeck] = useState<ICard[]>(decks[gameSettings.currentDeckName].deck);

    const deckOptionsArray: string[] = Object.keys(DeckName);

    const [levelOptions, setLevelOptions] = useState<IGameLevel[]>([]);
    const [deckOptions, setDeckOptions] = useState<IGameDeck[]>([]);
    console.log('deckOptionsArray', deckOptionsArray);
    console.log('deckOptions', deckOptions);
    // console.log('levelOptions', levelOptions);

    useEffect(() => {
        setLevelOptions(createLevelOptions());
        setDeckOptions(createDeckOptions());

        handleLevelSelection(gameSettings.currentLevel);
    }, []);

    const createLevelOptions = (): IGameLevel[] => {
        const levelOptions: IGameLevel[] = [];
        for (let i = 1; i <= 10; i++) {
            levelOptions.push({
                level: i,
                unlocked: true,
                completed: false,
                isSelected: false,
            });
        }
        return levelOptions;
    };

    const createDeckOptions = (): IGameDeck[] => {
        const currDeckOptions: IGameDeck[] = [];
        deckOptionsArray.forEach((deckOption) => {
            currDeckOptions.push({
                // name: DeckName[deckOptionsArray[i]],
                name: DeckName[deckOption],
                unlocked: true,
                completed: false,
                isSelected: false,
            });
        });
        console.log('currDeckOptions', currDeckOptions);
        return currDeckOptions;
    };

    const handleLevelSelection = (level: number): void => {
        setLevelOptions(
            levelOptions.map((levelOption) => {
                return levelOption.level === level
                    ? { ...levelOption, isSelected: true }
                    : { ...levelOption, isSelected: false };
            }),
        );
        setGameSettings({ ...gameSettings, currentLevel: level });
    };

    const handleDeckSelection = (deckName: DeckName): void => {
        setDeckOptions(
            deckOptions.map((deckOption) => {
                return deckOption.name === deckName
                    ? { ...deckOption, isSelected: true }
                    : { ...deckOption, isSelected: false };
            }),
        );
        setGameSettings({ ...gameSettings, currentDeckName: deckName });
    };

    const resetProfile = (): void => {
        setUserProfile(defaultUserProfile);
        setGameSettings(defaultGameSettings);
    };

    const increaseLevel = (): void => {
        // prevent from going over maximum
        setGameSettings({
            ...gameSettings,
            currentLevel: gameSettings.currentLevel++,
        });
    };

    return (
        <AppContext.Provider
            value={{
                // app (maybe)
                styles,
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
            }}
        >
            {children}
        </AppContext.Provider>
    );
};
