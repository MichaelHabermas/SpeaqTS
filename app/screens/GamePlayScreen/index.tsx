import { Dispatch, ReactElement, SetStateAction, useEffect, useState } from 'react';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { CommencementModal } from '../../components/CommencementModal';
import { GameCardsContainer } from '../../components/GameCardsContainer';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StreakTracker } from '../../components/StreakTracker';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { closers } from '../../data/incidentals/closers';
import { openers } from '../../data/incidentals/openers';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { isStar, Stars } from '../../ts/interfaces/IGameLevel';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { getIsChallengeLevel } from '../../utils/getIsChallengeLevel';

const INITIAL_GAME_STARS = 3;
const INITIAL_CLICKS = 0;
const COMMENCEMENT_SPEECH_BUFFER = 4000;

export const GamePlayScreen = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const {
        currCardToChoose,
        gameSettings,
        levelOptions,
        requestIdx,
        requests,
        speaker,
        streak,
        handleCorrectCardChoice,
        handleGameOver,
        resetGame,
        setCurrentGameDeck,
    } = useAppContext();

    const [isOpenersOpen, setIsOpenersOpen] = useState<boolean>(true);
    const [isClosersOpen, setIsClosersOpen] = useState<boolean>(false);
    const [speechCount, setSpeechCount] = useState<number>(0);
    const [gameStars, setGameStars] = useState<Stars>(INITIAL_GAME_STARS);
    const [, setHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setChallengeHelpClicks] = useState<number>(INITIAL_CLICKS);
    const [, setWrongChoiceClicks] = useState<number>(INITIAL_CLICKS);

    const { currentLevel } = gameSettings;
    const isChallengeLevel: boolean = getIsChallengeLevel(currentLevel);
    const request: ISentenceParts | undefined = requests[requestIdx];
    const preText: string = request?.pre ?? '';
    const postText: string = request?.post ?? '';
    const currCardText: string | undefined = currCardToChoose?.cardText;
    const gameplayBubbleText: string = `${preText}${currCardText}${postText}`;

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
            setIsClosersOpen(true);
        } else if (isCorrectChoice) {
            handleCorrectCardChoice();
        } else {
            // Incorrect choice
            updateStars(setWrongChoiceClicks);
            resetGame();
        }
    };

    const endCurrentGameplay = (): void => {
        if (isClosersOpen) {
            const currentLevelStars: Stars = levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
            const newStars: Stars = gameStars > currentLevelStars ? gameStars : currentLevelStars;

            setTimeout(() => {
                handleGameOver(navigation, newStars);
                resetCurrGame();
            }, COMMENCEMENT_SPEECH_BUFFER);
        }
    };

    const handleHelpBtn = (): void => {
        updateStars(setHelpClicks);
        handleNavButtonTap(ScreenName.Help);
    };

    const handleOptionsBtn = (): void => {
        handleNavButtonTap(ScreenName.Options);
    };

    const initializeGame = (): void => {
        setTimeout(() => {
            setIsOpenersOpen(false);
            setCurrentGameDeck();
        }, COMMENCEMENT_SPEECH_BUFFER);
    };

    useEffect(() => {
        initializeGame();
    }, []);

    useEffect(() => {
        endCurrentGameplay();
    }, [isClosersOpen]);

    useEffect(() => {
        const shouldDecrementStarsForBubbleClicks = speechCount === 3 && isChallengeLevel && gameStars > 0;

        if (shouldDecrementStarsForBubbleClicks) {
            updateStars(setChallengeHelpClicks);
        }
    }, [speechCount]);

    return (
        <Screen style={s.screen}>
            {isOpenersOpen ? <CommencementModal incidentals={openers} isOpen={isOpenersOpen} /> : <></>}
            {isClosersOpen ? <CommencementModal incidentals={closers} isOpen={isClosersOpen} /> : <></>}
            <ScreenHeader
                showLeftButton
                showRightButton
                navLeft={handleOptionsBtn}
                navLeftIcon={assets.buttons.optionsIconLight}
                navRight={handleHelpBtn}
                navRightIcon={assets.buttons.helpIconLight}
            />
            <StreakTracker />
            {!isOpenersOpen ? (
                <View style={s.view}>
                    <GameCardsContainer handleCardTap={handleCardTap} />
                    <SpeechBubble
                        speaker={speaker}
                        speechCount={speechCount}
                        setSpeechCount={setSpeechCount}
                        speechBubbleText={gameplayBubbleText}
                        isTappable
                    />
                </View>
            ) : (
                <></>
            )}
        </Screen>
    );
};
