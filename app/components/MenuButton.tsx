import React from "react";
import {
	Image,
	Pressable,
	StyleSheet,
	View,
} from "react-native";
import Text from "../components/Text";
import defaultStyles from "../config/styles";

interface IMenuButton {
	chosen: boolean;
	onPress: () => any;
	title: string;
	style?: any;
}

const MenuButton = (props: IMenuButton): JSX.Element => {
	// TODO: use style...?
	const { chosen, onPress, title, style } = props;

	return (
		<Pressable onPress={onPress}>
			<View style={styles.container}>
				{chosen && (
					<Image
						style={styles.club}
						source={require("../assets/club_orange.png")}
					/>
				)}
				<Text style={styles.selectionItem} fontFam="bowlby">
					{title}
				</Text>
			</View>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	club: {
		position: "absolute",
	},
	container: { alignItems: "center", justifyContent: "center" },
	selectionItem: {
		color: defaultStyles.colors.white,
		fontSize: 40,
	},
});

export default MenuButton;
