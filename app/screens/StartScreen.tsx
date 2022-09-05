import React, { useContext } from "react";
import { Image, StyleSheet } from "react-native";
import { NavigationRoute, NavigationScreenProp } from 'react-navigation';

// redux
// import { connect } from "react-redux";
//components
import ScreenHeader from "../components/ScreenHeader";
import Screen from "../components/Screen";

// assets
import speaq_logo from "../assets/speaq_logo.png";
import AppContext from "../contexts/appContext/appContext";
import { IAppContext } from "../contexts/appContext/IAppContext";
import { ScreenName } from "../contexts/appContext/AppContextProvider";
import ButtonMain from "../components/ButtonMain";
import { IScreenProps } from "./screenTypes";

// TODO: can I type this
const StartScreen = (props: IScreenProps): JSX.Element => {
	const { navigation } = props;
	const { profileCreated } = useContext<IAppContext>(AppContext);
	const { OptionsReset, UserProfile, LevelSelect } = ScreenName;

	// navLeftIcon={require("../assets/buttons/options_icon_light.png")}

	return (
		<Screen style={styles.screen}>
			<ScreenHeader
				navLeft={() => navigation.navigate(OptionsReset)}
				navLeftIcon={require("../assets/buttons/options_icon_light.png")}
				showRightButton={false}
				showTitle={false}
			/>
			<Image source={speaq_logo} style={styles.logo} />
			 {/*// TODO: get from context */}
			<ButtonMain title="Start" onPress={() => {
				navigation.navigate(profileCreated ? LevelSelect : UserProfile)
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

// const mapActionsToProps = {
//     updateRouterElem // unrelated example
// }

export default StartScreen;
