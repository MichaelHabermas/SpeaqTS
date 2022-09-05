import React, { useState } from 'react';
import AppContext from './appContext';
import {AvailableLanguages, DeckName, Games, Gender, IGameSettings, IUserProfile} from "./IAppContext";

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: AvailableLanguages.English,
        languageToLearn: null,
    }
    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const [profileCreated, setProfileCreated] = useState<boolean>(!!userProfile.languageToLearn); // TODO: set to false default when ready

    const defaultGameSettings: IGameSettings = {
        currentGame: Games.MatchAndMemory,
        currentLevel: 1,
        currentDeckName: DeckName.Numbers1,
    }
    const [gameSettings, setGameSettings] = useState(defaultGameSettings);

    const resetProfile = (): void => { setUserProfile(defaultUserProfile) };

    return (
        <AppContext.Provider value={{
            // app (maybe)
            profileCreated,
            setProfileCreated,
            userProfile,
            setUserProfile,
            resetProfile,
            // game (maybe)
            gameSettings,
            setGameSettings,
        }}>
            {children}
        </AppContext.Provider>
    );
};
