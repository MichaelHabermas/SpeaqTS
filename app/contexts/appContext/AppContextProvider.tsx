import React, { useState } from 'react';
import AppContext from './appContext';
import {
    DeckName, Games, Gender, ICard, ICardChoice, ICharacter, IGameSettings, IUserProfile, Language,
} from "./IAppContext";
import { deckShuffle, getRandomIdx } from "../../gameLogic";
import { characters, decks } from "../../test_data";
import {StyleSheetTypes, useStyles} from "../../styles/config/styles";

export const AppContextProvider = ({ children }): JSX.Element => {
    // const [state, dispatch] = useReducer(appReducer, {});

    const styles: {[p: string]: StyleSheetTypes} = useStyles();

    const defaultUserProfile: IUserProfile = {
        gender: Gender.Female,
        userLanguage: Language.English,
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
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);

    const deckIndices: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const initialIndex: number = getRandomIdx(12);

    const [currentDeck, setCurrentDeck] = useState<ICard[]>(decks[gameSettings.currentDeckName].deck);
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(deckIndices.filter((i) => i !== initialIndex))

    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languages[userProfile.languageToLearn ?? Language.English],
        cardIndex: initialIndex,
    }
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose)

    const resetProfile = (): void => {
        setUserProfile(defaultUserProfile);
        setGameSettings(defaultGameSettings);
    };

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setStreak(12);
    };

    const determineNextCard = (remainingCardIdxs: number[] = deckIndices): void => {
    	const randomCardIdx: number = remainingCardIdxs.length === 12
    		? getRandomIdx(remainingCardIdxs.length)
    		: remainingCardIdxs[getRandomIdx(remainingCardIdxs.length)];

        setRemainingCardIdxs(remainingCardIdxs.filter((num: number) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx].languages[userProfile.languageToLearn ?? Language.English],
            cardIndex: randomCardIdx,
        });
    };

    const increaseLevel = (): void => {
        // prevent from going over maximum
        setGameSettings({
            ...gameSettings,
            currentLevel: gameSettings.currentLevel++
        });
    }

    const resetGame = (): void => {
        shuffleAndSet();
        determineNextCard();
    };

    const setBubbleText = (): void => {
    	if (streak >= 0) {
            setCurrCardToChoose({
                ...currCardToChoose,
                cardText: currentDeck[currCardToChoose.cardIndex].languages[userProfile.languageToLearn ?? Language.English]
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
            styles,
            userProfile,
            setUserProfile,
            defaultUserProfile,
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
            increaseLevel,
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
