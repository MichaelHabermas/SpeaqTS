import React, { useEffect, useState } from 'react';

import { assets } from '../../assets';
import { GameCardsContainer } from '../../components/GameCardsContainer';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StreakTracker } from '../../components/StreakTracker';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import {
    ICard,
    ICardChoice,
    ICharacter,
    ILevelParts,
    ISentenceParts,
    Language,
    ScreenName,
} from '../../contexts/appContext/IAppContext';
import { characters, languageLevels } from '../../test_data';
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic';
import { IScreenNavigationProps } from '../screenTypes';

/**
 * TODO list: (currently unordered)
 * 1. Make sure progress is saved to (local data?) so can persist between sessions
 * 2. Determine need and uses of, if/then design and implement a scoring system
 * 3. Create working game session with (local state? Reducer?)
 * 4. Get LanguageLevels and decks from (the server? dynamically? etc?)
 **/

const INIT_STREAK = 12;

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { userProfile, gameSettings, currentDeck, setCurrentDeck } = useAppContext();

    const deckIndices: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLanguage: Language = userProfile.languageToLearn ?? Language.English;
    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languages[currLanguage],
        cardIndex: initialIndex,
    };
    const level: ILevelParts = languageLevels[currLanguage].levels[gameSettings.currentLevel ?? 1];

    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(deckIndices.filter((i) => i !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);

    const preText: string = requests[requestIdx]?.pre ?? '';
    const postText: string = requests[requestIdx]?.post ?? '';

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setStreak(12);
    };

    const determineNextCard = (remainingCardIdxs: number[] = deckIndices): void => {
        const randomCardIdx: number =
            remainingCardIdxs.length === 12
                ? getRandomIdx(remainingCardIdxs.length)
                : remainingCardIdxs[getRandomIdx(remainingCardIdxs.length)];

        setRemainingCardIdxs(remainingCardIdxs.filter((num: number) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx].languages[currLanguage],
            cardIndex: randomCardIdx,
        });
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
                cardText: currentDeck[currCardToChoose.cardIndex].languages[currLanguage],
            });
        }
    };

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && navigation.navigate(screen);
    };

    const handleGameOver = (): void => {
        setStreak(streak - 1);
        setTimeout(() => {
            navigation.navigate(ScreenName.GameOver);
            resetGame();
        }, 500);
    };

    const handleCardTap = (cardText: string): void => {
        // prevents over-selecting cards on game over
        if (streak <= 0) {
            return;
        }

        if (cardText === currCardToChoose.cardText) {
            streak <= 1 ? handleGameOver() : handleCorrectCardChoice();
        } else {
            resetGame();
        }
    };

    useEffect(() => {
        console.log('hits');
        resetGame();
    }, []);

    useEffect(() => {
        setRequestIdx(getRandomIdx(requests.length));
    }, [currCardToChoose.cardText]);

    useEffect(() => {
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    useEffect(() => {
        if (gameSettings.currentLevel && gameSettings.currentLevel % 5 === 0) {
            let newRequests: ISentenceParts[] = [];
            for (let i = 4; i > 0; i--) {
                newRequests = [
                    ...newRequests,
                    ...languageLevels[currLanguage].levels[((gameSettings.currentLevel ?? 5) - i).toString()].sentences,
                ];
            }
            setRequests(newRequests);
        } else {
            setRequests(level.sentences);
        }
    }, [gameSettings.currentLevel]);

    return (
        <Screen>
            <ScreenHeader
                showLeftButton
                showRightButton
                navLeft={(): void => handleNavButtonTap(ScreenName.Options)}
                navLeftIcon={assets.buttons.optionsIconLight}
                navRight={(): void => handleNavButtonTap(ScreenName.Help)}
                navRightIcon={assets.buttons.helpIconLight}
            />
            <StreakTracker streak={streak} />
            <GameCardsContainer handleCardTap={handleCardTap} />
            <SpeechBubble character={speaker} text={`${preText}${currCardToChoose.cardText}${postText}`} />
        </Screen>
    );
};
