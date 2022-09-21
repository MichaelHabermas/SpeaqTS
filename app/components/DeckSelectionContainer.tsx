import React, { useContext } from "react";
import { View, ScrollView } from "react-native";
import DeckOption from "./DeckOption";
import { DeckName, IAppContext, IGameDeck } from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface IDeckSelectionContainer {
	handleDeckSelection: (deckName: DeckName) => void;
	deckCards: IGameDeck[];
}

const DeckSelectionContainer = (props: IDeckSelectionContainer): JSX.Element => {
	const { handleDeckSelection, deckCards } = props;
	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<View style={styles.deckSelectionContainerContainer}>
			<ScrollView showsVerticalScrollIndicator={false}>
				<View style={styles.deckSelectionContainerSubContainer}>
					{deckCards.map((deck, index) => (
						<DeckOption
							key={index}
							handleDeckSelection={handleDeckSelection}
							name={deck.name}
							isSelected={deck.isSelected}
						/>
					))}
				</View>
			</ScrollView>
		</View>
	);
}

export default DeckSelectionContainer;
