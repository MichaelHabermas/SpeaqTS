import { Dispatch, ReactElement, SetStateAction, useEffect, useState } from 'react';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { GameCardsContainer } from '../../components/GameCardsContainer';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StreakTracker } from '../../components/StreakTracker';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { isStar, Stars } from '../../ts/interfaces/IGameLevel';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';

const INITIAL_GAME_STARS = 3;
const INITIAL_CLICKS = 0;

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const { streak, gameSettings, levelOptions, currCardToChoose, setCurrentGameDeck, resetGame, handleGameOver, handleCorrectCardChoice } =
        useAppContext();

    const [speechCount, setSpeechCount] = useState<number>(0);
    const [gameStars, setGameStars] = useState<Stars>(INITIAL_GAME_STARS);
    const [, setHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setChallengeHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setWrongChoiceClicks] = useState<number>(INITIAL_CLICKS);

    const isChallengeLevel: boolean = !!gameSettings.currentLevel && gameSettings.currentLevel % CHALLENGE_LEVEL_MULTIPLE === 0;

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && navigation.navigate(screen);
    };

    const decrementGameStars = (): void => {
        setGameStars((prev) => {
            const newStarVal = prev - 1;
            return isStar(newStarVal) ? newStarVal : 0;
        });
    };

    const updateStars = (setState: Dispatch<SetStateAction<number>>): void => {
        setState((prev) => {
            if (gameStars > 0 && prev >= 1) {
                decrementGameStars();
            }
            return prev < 1 ? prev + 1 : 0;
        });
    };

    const resetCurrGame = (): void => {
        setGameStars(INITIAL_GAME_STARS);
        setHelpClicks(INITIAL_CLICKS);
        setChallengeHelpClicks(INITIAL_CLICKS);
        setWrongChoiceClicks(INITIAL_CLICKS);
    };

    const handleCardTap = (cardText: string): void => {
        // prevents over-selecting cards
        if (streak <= 0) {
            return;
        }

        const isCorrectChoice = cardText === currCardToChoose?.cardText;
        const isLastCard = streak <= 1;
        setSpeechCount(0);

        if (isCorrectChoice && isLastCard) {
            const currentLevelStars: Stars = levelOptions.find((lvl) => Number(lvl.level) === gameSettings.currentLevel)?.stars ?? 0;
            const newStars: Stars = gameStars > currentLevelStars ? gameStars : currentLevelStars;

            handleGameOver(navigation, newStars);
            resetCurrGame();
        } else if (isCorrectChoice) {
            handleCorrectCardChoice();
        } else {
            // Incorrect choice
            updateStars(setWrongChoiceClicks);
            resetGame();
        }
    };

    const handleHelpBtn = (): void => {
        updateStars(setHelpClicks);
        handleNavButtonTap(ScreenName.Help);
    };

    const handleOptionsBtn = (): void => {
        handleNavButtonTap(ScreenName.Options);
    };

    useEffect(() => {
        setCurrentGameDeck();
    }, []);

    useEffect(() => {
        const shouldDecrementStarsForBubbleClicks = speechCount === 3 && isChallengeLevel && gameStars > 0;

        if (shouldDecrementStarsForBubbleClicks) {
            updateStars(setChallengeHelpClicks);
        }
    }, [speechCount]);

    return (
        <Screen style={s.screen}>
            <ScreenHeader
                showLeftButton
                showRightButton
                navLeft={handleOptionsBtn}
                navLeftIcon={assets.buttons.optionsIconLight}
                navRight={handleHelpBtn}
                navRightIcon={assets.buttons.helpIconLight}
            />
            <StreakTracker />
            <View style={s.view}>
                <GameCardsContainer handleCardTap={handleCardTap} />
                <SpeechBubble speechCount={speechCount} setSpeechCount={setSpeechCount} />
            </View>
        </Screen>
    );
};
