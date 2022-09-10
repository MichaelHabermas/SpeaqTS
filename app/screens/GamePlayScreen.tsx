import React, {useContext, useEffect, useState} from "react";
import { StyleSheet } from "react-native";
import GameCardsContainer from "../components/GameCardsContainer";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import SpeechBubble from "../components/SpeechBubble";
import StreakTracker from "../components/StreakTracker";
// TODO: get this from the server/dynamically
import { characters, decks, languageLevels } from "../test_data";
import { IScreenNavigationProps } from "./screenTypes";
import {IAppContext, ScreenName} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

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

	const preText: string = languageLevels[`${userProfile.languageToLearn}`].levels[gameSettings.currentLevel].pre;
	const postText: string = languageLevels[`${userProfile.languageToLearn}`].levels[gameSettings.currentLevel].post;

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
				text={`${preText}${currCardToChoose.cardText}${postText}`}
			/>
		</Screen>
	);
}

const styles = StyleSheet.create({});

export default GamePlayScreen;
