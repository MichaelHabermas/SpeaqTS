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
    Level,
    ScreenName,
} from '../../contexts/appContext/IAppContext';
import { characters, languageLevels } from '../../test_data';
import { CHALLENGE_LEVEL_MULTIPLE, FULL_DECK_INDICES, INIT_STREAK, LEVEL_MIN } from '../../utils/constants';
import { deckShuffle, getRandomIdx } from '../../utils/gameLogic/gameLogic';
import { IScreenNavigationProps } from '../screenTypes';

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { userProfile, gameSettings, currentDeck, setCurrentDeck } = useAppContext();

    const initialIndex: number = getRandomIdx(INIT_STREAK);
    const currLanguage: Language = userProfile.languageToLearn ?? Language.English;
    const defaultCurrCardToChoose: ICardChoice = {
        cardText: currentDeck[initialIndex].languages[currLanguage],
        cardIndex: initialIndex,
    };
    const currLvl: number = gameSettings.currentLevel ?? LEVEL_MIN;
    const level: ILevelParts = languageLevels[currLanguage][currLvl];

    const [remainingCardIdxs, setRemainingCardIdxs] = useState<number[]>(FULL_DECK_INDICES.filter((idx) => idx !== initialIndex));
    const [currCardToChoose, setCurrCardToChoose] = useState<ICardChoice>(defaultCurrCardToChoose);
    const [streak, setStreak] = useState<number>(INIT_STREAK);
    const [speaker, setSpeaker] = useState<ICharacter>(characters[2]);
    const [requests, setRequests] = useState<ISentenceParts[]>(level.sentences);
    const [requestIdx, setRequestIdx] = useState<number>(getRandomIdx(requests.length) ?? 0);
    console.log('A remainingCardIdxs', remainingCardIdxs);

    const preText: string = requests[requestIdx]?.pre ?? '';
    const postText: string = requests[requestIdx]?.post ?? '';

    const decrementStreak = (): void => setStreak((prev) => prev - 1);

    const resetStreak = (): void => setStreak(INIT_STREAK);

    const shuffleAndSet = (): void => {
        const shuffledDeck: ICard[] = deckShuffle(currentDeck);
        setCurrentDeck(shuffledDeck);
        setRemainingCardIdxs(FULL_DECK_INDICES);
        resetStreak();
    };

    const shuffleAndSet2 = new Promise((myResolve) => {
        myResolve(shuffleAndSet());
    });

    const determineNextCard = (): void => {
        console.log(' - - determineNextCard - -');
        console.log('remainingCardIdxs', remainingCardIdxs);
        const numOfCards: number = remainingCardIdxs.length;
        const randomIdx: number = getRandomIdx(numOfCards);
        console.log('numOfCards === INIT_STREAK', numOfCards === INIT_STREAK);
        const randomCardIdx: number = numOfCards === INIT_STREAK ? randomIdx : remainingCardIdxs[randomIdx];

        console.log('numOfCards', numOfCards);
        console.log('randomIdx', randomIdx);

        setRemainingCardIdxs((prev) => prev.filter((num) => num !== randomCardIdx));
        setCurrCardToChoose({
            cardText: currentDeck[randomCardIdx]?.languages[currLanguage] ?? '', // PROBLEM
            cardIndex: randomCardIdx,
        });
    };

    const resetGame = (): void => {
        shuffleAndSet2.then(() => determineNextCard());
    };

    const handleCorrectCardChoice = (): void => {
        determineNextCard();
        decrementStreak();
        const randomChar = characters[getRandomIdx(characters.length)];
        setSpeaker(randomChar);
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
            // resetGame();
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

    const constructChallengeLevel = (): void => {
        let cumulativeRequests: ISentenceParts[] = [];

        for (let i = CHALLENGE_LEVEL_MULTIPLE; LEVEL_MIN > 1; i--) {
            const levelToAddIdx: string = ((currLvl ?? CHALLENGE_LEVEL_MULTIPLE) - i).toString();
            const levelsByLanguage: Level = languageLevels[currLanguage];
            const level: ILevelParts = levelsByLanguage[levelToAddIdx];
            const newRequests: ISentenceParts[] = level.sentences;
            
            cumulativeRequests = [...cumulativeRequests, ...newRequests];
        }

        setRequests(cumulativeRequests);
    };
        
    /**
     * USE EFFECTS
     */

    useEffect(() => {
        console.log('1 HITS USE EFFECT');
        resetGame();
    }, []);

    useEffect(() => {
        console.log('2 HITS USE EFFECT');
        setRequestIdx(getRandomIdx(requests.length));
    }, [currCardToChoose?.cardText]);

    useEffect(() => {
        console.log('3 HITS USE EFFECT');
        setBubbleText();
    }, [currentDeck, remainingCardIdxs]);

    useEffect(() => {
        console.log('4 HITS USE EFFECT');
        // handles challenge levels
        const isChallengeLevel: boolean = !!currLvl && currLvl % CHALLENGE_LEVEL_MULTIPLE === 0;
 
        if (isChallengeLevel) {
            constructChallengeLevel();
        } else {
            setRequests(level.sentences);
        }
    }, [currLvl]);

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
