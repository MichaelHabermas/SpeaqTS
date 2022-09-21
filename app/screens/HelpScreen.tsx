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
	const { currentDeck, userProfile, styles } = useContext<IAppContext>(AppContext)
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
		<Screen darkScreen style={styles.helpScreenScreen}>
			<ScreenHeader
				navRight={() => navigation.goBack()}
				navRightIcon={assets.buttons.cancelIconDark}
				showLeftButton={false}
				title="Help"
			/>
			<View style={styles.helpScreenContainer}>
				<ScrollView showsVerticalScrollIndicator={false}>
					<View style={styles.helpScreenSubContainer}>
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


export default HelpScreen;
