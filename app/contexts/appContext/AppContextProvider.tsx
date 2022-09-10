import React, { useState } from 'react';
import AppContext from './appContext';
import {
    AvailableLanguages,
    DeckName,
    Games,
    Gender,
    ICardChoice,
    IGameSettings,
    IUserProfile,
    ScreenName
} from "./IAppContext";
import {deckShuffle, getRandomIdx} from "../../gameLogic";
import { characters, decks, languageLevels } from "../../test_data";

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
    const initialIndex: number = getRandomIdx(12);

    const [currentDeck, setCurrentDeck] = useState(decks[`${gameSettings.currentDeckName}`].deck);
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(deckIndices)

    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languageLevels[userProfile.languageToLearn],
        cardIndex: initialIndex,
    }
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose)

    console.log("cardText: ", currCardToChoose.cardText)
    console.log("remainingCardIdxs: ", remainingCardIdxs)
    console.log("cardIndex: ", currCardToChoose.cardIndex)

    const resetProfile = (): void => { setUserProfile(defaultUserProfile) };

    const shuffleAndSet = (): void => {
        const shuffledDeck = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setStreak(12);
    };

    const determineNextCard = (remainingCardIdxs: number[] = deckIndices): void => {
    	const randomCardIdx: number = remainingCardIdxs.length === 12
    		? getRandomIdx(remainingCardIdxs.length)
    		: remainingCardIdxs[getRandomIdx(remainingCardIdxs.length)];

        setRemainingCardIdxs(remainingCardIdxs.filter((num: number) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx].languageLevels[userProfile.languageToLearn],
            cardIndex: randomCardIdx,
        });
    };

    const resetGame = (): void => {
        shuffleAndSet();
        determineNextCard();
    };

    const setBubbleText = (): void => {
    	if (streak >= 0) {
            setCurrCardToChoose({
                ...currCardToChoose,
                cardText: currentDeck[currCardToChoose.cardIndex].languageLevels[userProfile.languageToLearn]
            })
    	}
    };

    const handleCorrectCardChoice = (): void => {
    	determineNextCard(remainingCardIdxs);
    	setStreak(streak - 1);
    	setSpeaker(characters[getRandomIdx(characters.length)]);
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
            // currentRequestText,
            // setCurrentRequestText,
            shuffleAndSet,
            determineNextCard,
            resetGame,
            setBubbleText,
            handleCorrectCardChoice,
            remainingCardIdxs,
            currCardToChoose,
        }}>
            {children}
        </AppContext.Provider>
    );
};
