import React, {useEffect, useState} from "react";
import { View, StyleSheet, ScrollView, Image, Platform } from "react-native";
import Text from "../components/Text";
import scrollIndicator from "../assets/menuAssets/lang_marker.png";
import defaultStyles from "../config/styles";

// temp variables
const SELECTION_WIDTH = 190;
const SPACING_FOR_SELECTION_INSET = 60;

const VertScrollSelector = ({ profile, scrollOptions, setNewProfile, style, value }): JSX.Element => {

	const handleScroll = (e): void => {
		const { contentOffset } = e.nativeEvent;
		const { x } = contentOffset;
		const index: number = Math.round(x / SELECTION_WIDTH);
		setNewProfile({
			...profile,
			[value]: scrollOptions[index] !== 'Choose'
				? scrollOptions[index]
				: null, // needed to prevent an 'undefined object' bug
		});
	};

	return (
		<View style={[styles.container, style]}>
			<Image source={scrollIndicator} style={styles.indicator} />
			<ScrollView
				contentContainerStyle={{
					// contentInset alternative for Android
					paddingHorizontal:
						// Horizontal spacing before and after the ScrollView
						Platform.OS === "android" ? SPACING_FOR_SELECTION_INSET : 0,
				}}
				contentInset={{
					// iOS ONLY
					top: 0,
					// Left spacing for the very first card
					left: SPACING_FOR_SELECTION_INSET,
					bottom: 0,
					// Right spacing for the very last card
					right: SPACING_FOR_SELECTION_INSET,
				}}
				decelerationRate="fast"
				// Change the direction to horizontal
				horizontal
				onScroll={(e): void => handleScroll(e)}
				// Reduce the number of events fired
				scrollEventThrottle={16000}
				showsHorizontalScrollIndicator={false}
				snapToAlignment="center"
				// Calculate the size for a card including marginLeft and marginRight
				snapToInterval={SELECTION_WIDTH + 10}
			>
				{scrollOptions.map((option, index) => {
					return (
						<View key={index} style={styles.option}>
							<Text style={styles.optionText}>{option}</Text>
						</View>
					);
				})}
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: defaultStyles.colors.white,
		borderRadius: 50,
		height: 60,
		justifyContent: "center",
		width: 100,
	},
	indicator: { position: "absolute", alignSelf: "center" },
	option: {
		alignItems: "center",
		backgroundColor: "transparent",
		justifyContent: "center",
		marginHorizontal: 5,
		width: SELECTION_WIDTH,
	},
	optionText: {
		color: defaultStyles.colors.light_blue,
		fontSize: 35,
		textShadowColor: "rgba(0, 0, 0, 0.0)",
		textShadowOffset: {
			height: 0,
			width: 0,
		},
		textShadowRadius: 0,
	},
});

export default VertScrollSelector;
