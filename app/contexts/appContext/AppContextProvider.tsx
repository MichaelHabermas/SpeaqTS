import React, { useState } from 'react';
import AppContext from './appContext';
import { AvailableLanguages, Gender, IUserProfile } from "./IAppContext";

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: AvailableLanguages.English,
        languageToLearn: null,
    }
    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const [profileCreated, setProfileCreated] = useState<boolean>(!!userProfile.languageToLearn); // TODO: set to false default when ready

    const resetProfile = (): void => {
        setUserProfile(defaultUserProfile)
    }

    return (
        <AppContext.Provider value={{
            profileCreated,
            setProfileCreated,
            userProfile,
            setUserProfile,
            resetProfile,
        }}>
            {children}
        </AppContext.Provider>
    );
};
