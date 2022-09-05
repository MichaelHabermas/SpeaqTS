import React from "react";
import {Pressable, StyleSheet, TouchableOpacity} from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

import colors from "../config/colors";
import Text from "./Text";

export interface IButtonProps {
	color?: string;
	onPress: any;
	title: string;
}

// const AppButton = ({ color = "yellow", onPress, style, title }): JSX.Element => {
const AppButton = (props: IButtonProps): JSX.Element => {
	const { color = "yellow", onPress, title = 'PRESS' } = props;
	return (
		<Pressable
			style={[styles.button, { backgroundColor: colors[color] }]}
			// style={[styles.button, { backgroundColor: colors[color] }, style]}
			onPress={onPress}
		>
			{/*<LinearGradient colors={["#F0FF49", "#FFF494"]} style={styles.button}>*/}
				<Text style={styles.text} fontFam="alfa">
					{title}
				</Text>
			{/*</LinearGradient>*/}
		</Pressable>
	);
}

const styles = StyleSheet.create({
	button: {
		alignItems: "center",
		backgroundColor: colors.gold,
		borderRadius: 10,
		justifyContent: "center",
		marginVertical: 10,
		padding: 3,
		shadowColor: "#000",
		shadowOffset: {
			width: 2,
			height: 2,
		},
		shadowOpacity: 0.2,
		shadowRadius: 8,
	},
	text: {
		color: colors.light_blue,
		fontSize: 50,
		paddingLeft: 90,
		paddingRight: 90,
		textShadowColor: "rgba(0, 0, 0, 0.0)",
		textShadowOffset: {
			height: 0,
			width: 0,
		},
		textShadowRadius: 0,
	},
});

export default AppButton;
