// libraries
import React, { useState } from 'react';

// contexts & reducers
import AppContext from './appContext';

// types, enums, & interfaces
import { ImageSourcePropType } from 'react-native';

export enum ScreenName {
    GameOver = 'GAME_OVER',
    GamePlay = 'GAME_PLAY',
    Help = 'HELP',
    LevelSelect = 'LEVEL_SELECT',
    Options = 'OPTIONS',
    OptionsReset = 'OPTIONS_RESET',
    Start = 'START',
    UserProfile = 'USER_PROFILE',
}

// helpers

// assets

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(gameReducer, {});
    const [profileCreated, setProfileCreated] = useState<boolean>(false); // TODO: set to false default when ready

    return (
        <AppContext.Provider value={{
            profileCreated,
            setProfileCreated,
        }}>
            {children}
        </AppContext.Provider>
    );
};
