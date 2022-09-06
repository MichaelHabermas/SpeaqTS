import React, { useState } from 'react';
import AppContext from './appContext';
import {AvailableLanguages, DeckName, Games, Gender, IGameSettings, IUserProfile, ScreenName} from "./IAppContext";
import {deckShuffle, idxRandomizer} from "../../gameLogic";
import { characters, decks, languages } from "../../test_data";

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: AvailableLanguages.English,
        languageToLearn: null,
    }
    const [userProfile, setUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const isProfileCreated: boolean = !!userProfile.languageToLearn;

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

    const [currentDeck, setCurrentDeck] = useState(decks[`${gameSettings.currentDeckName}`].deck);
    const [currentRequestText, setCurrentRequestText] = useState({
    	cardText: currentDeck[initialIndex].languages[userProfile.languageToLearn],
    	unchosen: deckIndices.filter(num => num != initialIndex),
    	currentCardIndex: initialIndex,
    });

    const resetProfile = (): void => { setUserProfile(defaultUserProfile) };

    const shuffleAndSet = (): void => {
        const shuffledDeck = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setStreak(12);
    };

    const determineNextCard = (array: number[] = deckIndices): void => {
    	const randomCardIdx: number = array.length == 12
    		? idxRandomizer(array.length)
    		: currentRequestText.unchosen[idxRandomizer(array.length)];

    	setCurrentRequestText({
    		...currentRequestText,
    		currentCardIndex: randomCardIdx,
    		cardText: currentDeck[randomCardIdx].languages[userProfile.languageToLearn],
    		unchosen: array.filter(num => num != randomCardIdx),
    	});
    };

    const resetStreak = (): void => {
        shuffleAndSet();
        determineNextCard();
    };

    const setBubbleText = (): void => {
    	if (streak >= 0) {
    		setCurrentRequestText({
    			...currentRequestText,
    			cardText: currentDeck[currentRequestText.currentCardIndex].languages[userProfile.languageToLearn],
    		});
    	}
    };

    const handleCorrectCardChoice = (): void => {
    	determineNextCard(currentRequestText.unchosen);
    	setStreak(streak - 1);
    	setSpeaker(characters[idxRandomizer(characters.length)]);
    };

    return (
        <AppContext.Provider value={{
            // app (maybe)
            userProfile,
            setUserProfile,
            isProfileCreated,
            resetProfile,
            // game (maybe)
            gameSettings,
            setGameSettings,
            streak,
            setStreak,
            speaker,
            setSpeaker,
            currentDeck,
            setCurrentDeck,
            currentRequestText,
            // setCurrentRequestText,
            shuffleAndSet,
            determineNextCard,
            resetStreak,
            setBubbleText,
            handleCorrectCardChoice
        }}>
            {children}
        </AppContext.Provider>
    );
};
