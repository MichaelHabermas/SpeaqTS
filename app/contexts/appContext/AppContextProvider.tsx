import React, { useState } from 'react';
import AppContext from './appContext';
import { AvailableLanguages, DeckName, Games, Gender, IGameSettings, IUserProfile } from "./IAppContext";
import { idxRandomizer } from "../../gameLogic";
import { characters, decks, languages } from "../../test_data";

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

    const [streak, setStreak] = useState<number>(12);
    const [speaker, setSpeaker] = useState(characters[2]);

    const deckIndices: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const initialIndex: number = idxRandomizer(12);

    const [currentDeck, setCurrentDeck] = useState(decks[gameSettings.currentDeckName].deck);
    const [currentRequestText, setCurrentRequestText] = useState({
    	cardText: currentDeck[initialIndex].languages[userProfile.languageToLearn],
    	unchosen: deckIndices.filter(num => num != initialIndex),
    	currentCardIndex: initialIndex,
    });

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
