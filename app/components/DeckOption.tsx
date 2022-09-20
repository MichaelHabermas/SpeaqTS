import React, {useContext} from "react";
import {View, Pressable} from "react-native";
import Text from "./Text";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

// TODO: change all to press-able
const DeckOption = ({ name, handleDeckSelection, isSelected = false }): JSX.Element => {
	const {styles} = useContext<IAppContext>(AppContext);

	return (
		<Pressable onPress={() => handleDeckSelection(name)}>
			<View style={{ marginHorizontal: 10 }}>
				<View style={[styles.container, styles.notSelectedContainer]}>
					<Text style={styles.deckOptionText}>{name}</Text>
				</View>
				{isSelected && (
					<View style={[styles.container, styles.selectedContainer]}>
						<Text style={styles.deckOptionText}>{name}</Text>
					</View>
				)}
			</View>
		</Pressable>
	);
}

export default DeckOption;
