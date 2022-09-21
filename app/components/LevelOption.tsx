import React, {useContext} from "react";
import { View, TouchableWithoutFeedback } from "react-native";
import Text from "./Text";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface ILevelOption {
	handleLevelSelection: (level: number) => void;
	level: number;
	isSelected: boolean;
}

const LevelOption = (props: ILevelOption): JSX.Element => {
	const { handleLevelSelection, level, isSelected } = props;
	const {styles} = useContext<IAppContext>(AppContext);

	return (
		<TouchableWithoutFeedback onPress={() => handleLevelSelection(level)}>
			<View>
				<View style={[styles.levelOptionContainer, styles.levelOptionNotSelectedContainer]}>
					<Text style={styles.levelOptionText}>{level}</Text>
				</View>
				{isSelected && (
					<View style={[styles.levelOptionContainer, styles.levelOptionSelectedContainer]}>
						<Text style={styles.levelOptionText}>{level}</Text>
					</View>
				)}
			</View>
		</TouchableWithoutFeedback>
	);
}

export default LevelOption;
