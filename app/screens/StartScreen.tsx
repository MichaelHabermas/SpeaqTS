import React, { useContext } from "react";
import { Image, StyleSheet } from "react-native";
import AppContext from "../contexts/appContext/appContext";
import ButtonMain from "../components/ButtonMain";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import {IAppContext, ScreenName} from "../contexts/appContext/IAppContext";
import { IScreenNavigationProps } from "./screenTypes";
import speaq_logo from "../assets/speaq_logo.png";

const StartScreen = (props: IScreenNavigationProps): JSX.Element => {
	const { navigation } = props;

	const { isProfileCreated } = useContext<IAppContext>(AppContext);

	const { OptionsReset, UserProfile, LevelSelect } = ScreenName;

	return (
		<Screen style={styles.screen}>
			<ScreenHeader
				navLeft={() => navigation.navigate(OptionsReset)}
				navLeftIcon={require("../assets/buttons/options_icon_light.png")}
				showRightButton={false}
				showTitle={false}
			/>
			<Image source={speaq_logo} style={styles.logo} />
			<ButtonMain title="Start" onPress={() => {
				navigation.navigate(isProfileCreated ? LevelSelect : UserProfile)
			}} />
		</Screen>
	);
}

const styles = StyleSheet.create({
	logo: {
		alignItems: "center",
		justifyContent: "center",
		marginBottom: "30%",
		marginTop: "45%",
	},
	screen: {
		alignItems: "center",
		flex: 1,
		height: "100%",
		width: "100%",
	},
});

// const mapStateToProps = state => ({
// 	profileCreated: state.matchAndMemory.profileCreated,
// });

export default StartScreen;
