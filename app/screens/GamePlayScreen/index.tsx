import React, { useState } from 'react';

import { assets } from '../../assets';
import { GameCardsContainer } from '../../components/GameCardsContainer';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StreakTracker } from '../../components/StreakTracker';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { IScreenNavigationProps } from '../screenTypes';

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { streak, currCardToChoose, resetGame, handleGameOver, handleCorrectCardChoice } = useAppContext();
    const { canPlayAudio } = useAudio();

    const [speechCount, setSpeechCount] = useState<number>(0);

    const handleNavButtonTap = (screen: ScreenName): void => {
        streak > 0 && navigation.navigate(screen);
    };
    
    const handleCardTap = (cardText: string): void => {
        // prevents over-selecting cards
        if (streak <= 0 || !canPlayAudio) {
            return;
        }
        const isCorrectChoice = cardText === currCardToChoose.cardText;
        const isLastCard = streak <= 1;

        if (isCorrectChoice && isLastCard) {
            handleGameOver(navigation);
        } else if (isCorrectChoice) {
            handleCorrectCardChoice();
        } else {
            resetGame();
        }
        setSpeechCount(0);
    };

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
            <StreakTracker />
            <GameCardsContainer handleCardTap={handleCardTap} />
            <SpeechBubble speechCount={speechCount} />
        </Screen>
    );
};
