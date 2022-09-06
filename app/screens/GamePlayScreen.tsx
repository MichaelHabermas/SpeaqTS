import React, {useContext, useEffect, useState} from "react";
import { StyleSheet } from "react-native";

// redux
// import { connect } from "react-redux";

// components
import GameCardsContainer from "../components/GameCardsContainer";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import SpeechBubble from "../components/SpeechBubble";
import StreakTracker from "../components/StreakTracker";

// logic
import { deckShuffle, idxRandomizer } from "../gameLogic";

// TODO: get this from the server/dynamically
import { characters, decks, languages } from "../test_data";
import { IScreenNavigationProps } from "./screenTypes";
import {IAppContext, ScreenName} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

// setup
// const deckIndices: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// const initialIndex: number = idxRandomizer(12);

const GamePlayScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
	const {
		streak,
		setStreak,
		speaker,
		setSpeaker,
		currentDeck,
		setCurrentDeck,
		currentRequestText,
		resetStreak,
		shuffleAndSet,
		setBubbleText,
		handleCorrectCardChoice,
		userProfile,
		gameSettings,
	} = useContext<IAppContext>(AppContext)

	// const [streak, setStreak] = useState<number>(12);
	// const [speaker, setSpeaker] = useState(characters[2]);
	// // const [currentDeck, setCurrentDeck] = useState(decks[currentDeckName].deck);
	// const [currentRequestText, setCurrentRequestText] = useState({
	// 	cardText: currentDeck[initialIndex].languages[languageToLearn],
	// 	unchosen: deckIndices.filter(num => num != initialIndex),
	// 	currentCardIndex: initialIndex,
	// });

	const preText: string = languages[`${userProfile.languageToLearn}`].levels[gameSettings.currentLevel].pre;
	const postText: string = languages[`${userProfile.languageToLearn}`].levels[gameSettings.currentLevel].post;

	// const preText: string = 'PRE ';
	// const postText: string = ' POST.';

	useEffect(() => {
		resetStreak();
	}, []);

	useEffect(() => {
		setBubbleText();
	}, [currentDeck, currentRequestText.unchosen]);

	const handleNavButtonTap = (screen: ScreenName): void => {
		streak > 0 && navigation.navigate(screen);
	};

	// const shuffleAndSet = (): void => {
	// 	const shuffledDeck = deckShuffle(currentDeck);
	// 	setCurrentDeck(shuffledDeck);
	// 	setStreak(12);
	// };

	// const determineNextCard = (array = deckIndices): void => {
	// 	const randomCardIdx: number = array.length == 12
	// 		? idxRandomizer(array.length)
	// 		: currentRequestText.unchosen[idxRandomizer(array.length)];
	//
	// 	setCurrentRequestText({
	// 		...currentRequestText,
	// 		currentCardIndex: randomCardIdx,
	// 		// cardText: currentDeck[randomCardIdx].languages[languageToLearn],
	// 		unchosen: array.filter(num => num != randomCardIdx),
	// 	});
	// };

	// const setBubbleText = (): void => {
	// 	if (streak >= 0) {
	// 		setCurrentRequestText({
	// 			...currentRequestText,
	// 			cardText:
	// 				currentDeck[currentRequestText.currentCardIndex].languages[
	// 					languageToLearn
	// 				],
	// 		});
	// 	}
	// };

	const handleCardTap = (cardText): void => {
		// prevent over-selecting cards on game over
		if (streak <= 0) return;

		if (cardText === currentRequestText.cardText) {
			streak <= 1
				? handleGameOver()
				: handleCorrectCardChoice()
		} else {
			resetStreak();
		}
	};

	// const handleCorrectCardChoice = (): void => {
	// 	determineNextCard(currentRequestText.unchosen);
	// 	setStreak(streak - 1);
	// 	setSpeaker(characters[idxRandomizer(characters.length)]);
	// };

	// const resetStreak = (): void => {
	// 	shuffleAndSet();
	// 	determineNextCard();
	// };

	const handleGameOver = (): void => {
		setStreak(streak - 1);
		setTimeout(() => {
			navigation.navigate(ScreenName.GameOver);
			resetStreak();
		}, 500);
	};

	return (
		<Screen>
		{/*<Screen style={styles.screen}>*/}
			<ScreenHeader
				navLeft={() => handleNavButtonTap(ScreenName.Options)}
				navLeftIcon={require("../assets/buttons/options_icon_light.png")}
				navRight={() => handleNavButtonTap(ScreenName.Help)}
				navRightIcon={require("../assets/buttons/help_icon_light.png")}
				showTitle={false}
			/>
			<StreakTracker streak={streak} />
			<GameCardsContainer handleCardTap={handleCardTap} deck={currentDeck} />
			<SpeechBubble
				character={speaker}
				text={`${preText}${currentRequestText.cardText}${postText}`}
				// text={`${preText} MIDDLE ${postText}`}
			/>
		</Screen>
	);
}

const styles = StyleSheet.create({});

export default GamePlayScreen;
