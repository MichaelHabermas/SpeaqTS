import React, { useState } from 'react';

import { StyleSheetTypes, useStyles } from '../../styles/config/styles';
import { decks } from '../../test_data';
import AppContext from './appContext';
import { DeckName, Games, Gender, ICard, IGameSettings, IUserProfile, Language } from './IAppContext';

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
            }}
        >
            {children}
        </AppContext.Provider>
    );
};
