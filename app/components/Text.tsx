import React from "react";
import { Text, StyleSheet } from "react-native";
import {
	useFonts,
	AlfaSlabOne_400Regular,
} from "@expo-google-fonts/alfa-slab-one";
import { BowlbyOneSC_400Regular } from "@expo-google-fonts/bowlby-one-sc";

import defaultStyles from "../config/styles";

const AppText = ({ children, fontFam = "alfa", style, ...otherProps }): JSX.Element => {
	// const [fontsLoaded] = useFonts({
	// 	AlfaSlabOne_400Regular,
	// 	BowlbyOneSC_400Regular,
	// });

	// TODO: rename this
	const fontyFont: string = fontFam === "bowlby" ? "BowlbyOneSC_400Regular" : "AlfaSlabOne_400Regular";

	// if (!fontsLoaded) {
	// 	return <AppLoading />;
	// }

	return (
		<Text
			numberOfLines={4}
			style={[
				styles.text,
				style,
				{ fontFamily: fontyFont },
			]}
		>
			{children}
		</Text>
	);
}

const styles = StyleSheet.create({
	text: {
		color: defaultStyles.colors.white,
		textShadowColor: "rgba(0, 0, 0, 0.25)",
		textShadowOffset: {
			width: 2,
			height: 2,
		},
		textShadowRadius: 8,
	},
});

export default AppText;
