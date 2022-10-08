import React, { useContext, useEffect, useState } from 'react';

import { assets } from '../assets';
import GameCardsContainer from '../components/GameCardsContainer';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import SpeechBubble from '../components/SpeechBubble';
import StreakTracker from '../components/StreakTracker';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ICard, ICardChoice, ICharacter, Language, ScreenName } from '../contexts/appContext/IAppContext';
import { deckShuffle, getRandomIdx } from '../gameLogic';
import { characters, languageLevels } from '../test_data';
import { IScreenNavigationProps } from './screenTypes';

/**
 * TODO list: (currently unordered)
 * 1. Make sure progress is saved to (local data?) so can persist between sessions
 * 2. Determine need and uses of, if/then design and implement a scoring system
 * 3. Create working game session with (local state? Reducer?)
 * 4. Get LanguageLevels and decks from (the server? dynamically? etc?)
 **/

const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { userProfile, gameSettings, currentDeck, setCurrentDeck } = useContext<IAppContext>(AppContext);

    const deckIndices: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const initialIndex: number = getRandomIdx(12);
    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(deckIndices.filter((i) => i !== initialIndex));

    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languages[userProfile.languageToLearn ?? Language.English],
        cardIndex: initialIndex,
    };
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(12);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);

    // TODO: this will need to change when there are more than 1 options
    const preText: string =
        languageLevels[userProfile.languageToLearn ?? Language.English].levels[gameSettings.currentLevel].pre;
    const postText: string =
        languageLevels[userProfile.languageToLearn ?? Language.English].levels[gameSettings.currentLevel].post;

    useEffect(() => {
        resetGame();
    }, []);

    useEffect(() => {
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setStreak(12);
    };

    const resetGame = (): void => {
        shuffleAndSet();
        determineNextCard();
    };

    const handleCorrectCardChoice = (): void => {
        determineNextCard(remainingCardIdxs);
        setStreak(streak - 1);
        setSpeaker(characters[getRandomIdx(characters.length)]);
    };

    const setBubbleText = (): void => {
        if (streak >= 0) {
            setCurrCardToChoose({
                ...currCardToChoose,
                cardText:
                    currentDeck[currCardToChoose.cardIndex].languages[userProfile.languageToLearn ?? Language.English],
            });
        }
    };

    const determineNextCard = (remainingCardIdxs: number[] = deckIndices): void => {
        const randomCardIdx: number =
            remainingCardIdxs.length === 12
                ? getRandomIdx(remainingCardIdxs.length)
                : remainingCardIdxs[getRandomIdx(remainingCardIdxs.length)];

        setRemainingCardIdxs(remainingCardIdxs.filter((num: number) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx].languages[userProfile.languageToLearn ?? Language.English],
            cardIndex: randomCardIdx,
        });
    };

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && navigation.navigate(screen);
    };

    const handleCardTap = (cardText: string): void => {
        // prevent over-selecting cards on game over
        if (streak <= 0) return;

        if (cardText === currCardToChoose.cardText) {
            streak <= 1 ? handleGameOver() : handleCorrectCardChoice();
        } else {
            resetGame();
        }
    };

    const handleGameOver = (): void => {
        setStreak(streak - 1);
        setTimeout(() => {
            navigation.navigate(ScreenName.GameOver);
            resetGame();
        }, 500);
    };

    return (
        <Screen>
            <ScreenHeader
                showLeftButton
                showRightButton
                navLeft={() => handleNavButtonTap(ScreenName.Options)}
                navLeftIcon={assets.buttons.optionsIconLight}
                navRight={() => handleNavButtonTap(ScreenName.Help)}
                navRightIcon={assets.buttons.helpIconLight}
            />
            <StreakTracker streak={streak} />
            <GameCardsContainer handleCardTap={handleCardTap} deck={currentDeck} />
            <SpeechBubble character={speaker} text={`${preText}${currCardToChoose.cardText}${postText}`} />
        </Screen>
    );
};

export default GamePlayScreen;
