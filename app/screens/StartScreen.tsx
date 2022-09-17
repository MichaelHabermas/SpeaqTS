import React, { useContext } from "react";
import { Image } from "react-native";
import AppContext from "../contexts/appContext/appContext";
import ButtonMain from "../components/ButtonMain";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import {IAppContext, ScreenName} from "../contexts/appContext/IAppContext";
import { IScreenNavigationProps } from "./screenTypes";
import { assets } from "../assets";

const StartScreen = (props: IScreenNavigationProps): JSX.Element => {
	const { navigation } = props;

	const { isProfileCreated, styles } = useContext<IAppContext>(AppContext);
	const { OptionsReset, UserProfile, LevelSelect } = ScreenName;

	return (
		<Screen style={styles.screen}>
			<ScreenHeader
				navLeft={() => navigation.navigate(OptionsReset)}
				navLeftIcon={assets.buttons.optionsIconLight}
				showRightButton={false}
				showTitle={false}
			/>
			<Image source={assets.menuAssets.speaqLogo} style={styles.logo} />
			<ButtonMain title="Start" onPress={() => {
				navigation.navigate(isProfileCreated ? LevelSelect : UserProfile)
			}} />
		</Screen>
	);
}

export default StartScreen;
