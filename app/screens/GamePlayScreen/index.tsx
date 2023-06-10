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
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic/gameLogic';
import { IScreenNavigationProps } from '../screenTypes';

const INIT_STREAK: number = 12;
const DECK_INDICES: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const CHALLENGE_LEVEL_MULTIPLE: number = 5;
const LEVEL_BLOCK_MIN: number = 1;

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { userProfile, gameSettings, currentDeck, setCurrentDeck } = useAppContext();

    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLanguage: Language = userProfile.languageToLearn ?? Language.English;
    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languages[currLanguage],
        cardIndex: initialIndex,
    };
    const level: ILevelParts = languageLevels[currLanguage].levels[gameSettings.currentLevel ?? LEVEL_BLOCK_MIN];

    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);

    const preText: string = requests[requestIdx]?.pre ?? '';
    const postText: string = requests[requestIdx]?.post ?? '';

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        resetStreak();
    };

    const determineNextCard = (remainingCardIdxs: number[] = DECK_INDICES): void => {
        const randomCardIdx: number = remainingCardIdxs.length === INIT_STREAK 
            ? getRandomIdx(remainingCardIdxs.length)
            : remainingCardIdxs[getRandomIdx(remainingCardIdxs.length)];

        setRemainingCardIdxs((prev) => prev.filter((num: number) => num !== randomCardIdx));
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
        decrementStreak();
        setSpeaker(characters[getRandomIdx(characters.length)]);
    };

    const setBubbleText = (): void => {
        if (streak >= 0) {
            setCurrCardToChoose((prev) => ({
                ...prev,
                cardText: currentDeck[prev.cardIndex].languages[currLanguage],
            }));
        }
    };

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && navigation.navigate(screen);
    };

    const handleGameOver = (): void => {
        decrementStreak();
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
        const isCorrectChoice = cardText === currCardToChoose.cardText;
        const isLastCard = streak <= 1;

        if (isCorrectChoice && isLastCard) {
            handleGameOver();
        } else if (isCorrectChoice) {
            handleCorrectCardChoice();
        } else {
            resetGame();
        }
    };

    /**
     * USE EFFECTS
     */
    
    useEffect(() => {
        setRequestIdx(getRandomIdx(requests.length));
    }, [currCardToChoose?.cardText]);

    useEffect(() => {
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    useEffect(() => {
        // handles challenge levels
        if (gameSettings.currentLevel && gameSettings.currentLevel % CHALLENGE_LEVEL_MULTIPLE === 0) {
            let newRequests: ISentenceParts[] = [];

            for (let i = CHALLENGE_LEVEL_MULTIPLE; LEVEL_BLOCK_MIN > 1; i--) {
                newRequests = [
                    ...newRequests,
                    ...languageLevels[currLanguage].levels[((gameSettings.currentLevel ?? CHALLENGE_LEVEL_MULTIPLE) - i).toString()].sentences,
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
