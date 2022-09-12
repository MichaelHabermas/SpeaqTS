import React, { useContext, useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import HelpMenuItem from "../components/HelpMenuItem";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import { assets } from "../assets";
import AppContext from "../contexts/appContext/appContext";
import { IAppContext, IHelpCard, Language } from "../contexts/appContext/IAppContext";
import { IScreenNavigationProps } from "./screenTypes";

import { decks } from "../test_data";

const HelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
	const { currentDeck, userProfile } = useContext<IAppContext>(AppContext)
	const [deck, setDeck] = useState<IHelpCard[]>([]);

	useEffect(() => {
		const helpCards: IHelpCard[] = decks[currentDeck].deck.map(card => {
			return {
				id: card.id,
				image: card.image,
				name: card.languages[userProfile.languageToLearn ?? Language.English],
			};
		});
		setDeck(helpCards);
	}, []);

	return (
		<Screen screen={true} style={styles.screen}>
			<ScreenHeader
				navRight={() => navigation.goBack()}
				navRightIcon={assets.buttons.cancelIconDark}
				showLeftButton={false}
				title="Help"
			/>
			<View style={styles.container}>
				<ScrollView showsVerticalScrollIndicator={false}>
					<View style={styles.subContainer}>
						{deck.map(card => (
							<HelpMenuItem
								key={card.id}
								onPress={() => {
									// TODO: have the card audio play here
									console.log(`Card ${card.name} pressed`)
								}}
								card={card}
							/>
							// TODO: add a divider between cards
						))}
					</View>
				</ScrollView>
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	container: {
		alignSelf: "center",
		bottom: 0,
		height: "90%",
		marginBottom: Platform.OS === "ios" ? -35 : 0, // TODO: fix all these with Constants
		position: "absolute",
		width: "90%",
	},
	subContainer: {
		height: "100%",
		width: "100%",
	},
	screen: {
		width: "100%",
	},
});

// const mapStateToProps = state => ({
// 	currentDeckName: state.matchAndMemory.gameSettings.currentDeckName,
// 	languageToLearn: state.matchAndMemory.gameSettings.languageToLearn,
// });

export default HelpScreen;
