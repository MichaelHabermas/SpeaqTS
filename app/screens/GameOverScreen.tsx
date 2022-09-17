import React, {useContext} from "react";
import { View } from "react-native";
import NavButtonSection from "../components/NavButtonSection";
import Screen from "../components/Screen";
import Text from "../components/Text";
import {IScreenNavigationProps} from "./screenTypes";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

const GameOverScreen = (props: IScreenNavigationProps): JSX.Element => {
	const { navigation } = props;
	const { gameSettings, styles, userProfile } = useContext<IAppContext>(AppContext);

	/**
	 * TODO: this screen needs a LOT of work
	 * 1. list needed work
	 * 2.
	 **/
	return (
		<Screen screen={true}>
			<View style={styles.gameOverTextContainer}>
				<Text style={styles.gameOverText}>`Level ${gameSettings.currentLevel} Complete!`</Text>
				<Text style={styles.gameOverText}>`Language: ${userProfile.languageToLearn}`</Text>
				<Text style={styles.gameOverText}>`Deck: ${gameSettings.currentDeckName}`</Text>
				<Text style={styles.gameOverText}>`Next Level: ${gameSettings.currentLevel + 1}`</Text>
			</View>
			<NavButtonSection navigation={navigation} />
		</Screen>
	);
}

export default GameOverScreen;
