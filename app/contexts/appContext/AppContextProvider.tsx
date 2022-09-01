// libraries
import React, { useEffect, useReducer, useState } from 'react';

// contexts & reducers
import AppContext from './appContext';

// types, enums, & interfaces
import { ImageSourcePropType } from 'react-native';

// helpers

// assets

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(gameReducer, {});

    return (
        <AppContext.Provider value={{}}>
            {children}
        </AppContext.Provider>
    );
};
