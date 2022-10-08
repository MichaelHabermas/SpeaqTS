import React, {useContext, useEffect, useState} from "react";
import GameCardsContainer from "../components/GameCardsContainer";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import SpeechBubble from "../components/SpeechBubble";
import StreakTracker from "../components/StreakTracker";
import {languageLevels} from "../test_data";
import {IScreenNavigationProps} from "./screenTypes";
import {IAppContext, Language, ScreenName} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";
import {assets} from "../assets";

/**
 * TODO list: (currently unordered)
 * 1. Make sure progress is saved to (local data?) so can persist between sessions
 * 2. Determine need and uses of, if/then design and implement a scoring system
 * 3. Create working game session with (local state? Reducer?)
 * 4. Get LanguageLevels and decks from (the server? dynamically? etc?)
 **/

const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
	const {
		streak,
		setStreak,
		speaker,
		currentDeck,
		resetGame,
		setBubbleText,
		handleCorrectCardChoice,
		userProfile,
		gameSettings,
		remainingCardIdxs,
		currCardToChoose,
	} = useContext<IAppContext>(AppContext)

	// const [gameState, setGameState] = useState({  });
	console.log('gameSettings', gameSettings);
	console.log('currentDeck', currentDeck);
	console.log('remainingCardIdxs', remainingCardIdxs);
	console.log('currCardToChoose', currCardToChoose);
	console.log(' - - - - ');


	// TODO: this will need to change when there are more than 1 options
	const preText: string = languageLevels[userProfile.languageToLearn ?? Language.English].levels[gameSettings.currentLevel].pre;
	const postText: string = languageLevels[userProfile.languageToLearn ?? Language.English].levels[gameSettings.currentLevel].post;

	useEffect(() => {
		resetGame();
	}, []);

	useEffect(() => {
		setBubbleText();
	}, [currentDeck, remainingCardIdxs]);

	const handleNavButtonTap = (screen: ScreenName): void => {
		streak > 0 && navigation.navigate(screen);
	};

	const handleCardTap = (cardText: string): void => {
		// prevent over-selecting cards on game over
		if (streak <= 0) return;

		if (cardText === currCardToChoose.cardText) {
			streak <= 1
				? handleGameOver()
				: handleCorrectCardChoice()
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
			<SpeechBubble
				character={speaker}
				text={`${preText}${currCardToChoose.cardText}${postText}`}
			/>
		</Screen>
	);
}

export default GamePlayScreen;
