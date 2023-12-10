import { Dispatch, SetStateAction, useEffect, useState } from 'react';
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

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { streak, gameSettings, levelOptions, currCardToChoose, setCurrentGameDeck, resetGame, handleGameOver, handleCorrectCardChoice } =
        useAppContext();

    const [speechCount, setSpeechCount] = useState<number>(0);
    const [gameStars, setGameStars] = useState<Stars>(3);
    const [, setHelpClicks] = useState<number>(0);
    const [, setChallengeHelpClicks] = useState<number>(0);
    const [, setWrongChoiceClicks] = useState<number>(0);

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
        <Screen>
            <ScreenHeader
                showLeftButton
                showRightButton
                navLeft={handleOptionsBtn}
                navLeftIcon={assets.buttons.optionsIconLight}
                navRight={handleHelpBtn}
                navRightIcon={assets.buttons.helpIconLight}
            />
            <View style={s.view}>
                <StreakTracker />
                <GameCardsContainer handleCardTap={handleCardTap} />
                <SpeechBubble speechCount={speechCount} setSpeechCount={setSpeechCount} />
            </View>
        </Screen>
    );
};
