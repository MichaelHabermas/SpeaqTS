import React, {ReactNode} from "react";
import Constants from "expo-constants";
import { StyleSheet, ImageBackground, SafeAreaView, View } from "react-native";
import { assets } from "../assets";

interface IScreenProps {
	children: ReactNode;
	screen?: boolean;
	style?: any;
}

const Screen = (props: IScreenProps): JSX.Element => {
	const { children, screen = false, style } = props;

	return (
		<ImageBackground
			source={assets.menuAssets.screenBG}
			style={styles.background}
		>
			{screen ? (
				<ImageBackground
					source={assets.menuAssets.screenBGOverlay}
					style={styles.background}
				>
					<SafeAreaView style={[styles.screen, style]}>
						<View style={[styles.view, style]}>{children}</View>
					</SafeAreaView>
				</ImageBackground>
			) : (
				<SafeAreaView style={[styles.screen, style]}>
					<View style={[styles.view, style]}>{children}</View>
				</SafeAreaView>
			)}
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
	background: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		width: "100%",
	},
	screen: {
		paddingTop: Constants.statusBarHeight,
		flex: 1,
		width: "100%",
	},
	view: {
		flex: 1,
	},
});

export default Screen;
