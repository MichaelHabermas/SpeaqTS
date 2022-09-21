import React, {useContext} from "react";
import {TouchableOpacity, Image, ImageStyle, StyleProp} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";
import {ITheme, useTheme} from "../styles/config/themes";

interface INavButton {
	icon: any;
	onPress: any;
	positionAndSize: any;
	shape?: any;
}

const NavButton = (props: INavButton): JSX.Element => {
	const {styles} = useContext<IAppContext>(AppContext);
	const theme: ITheme = useTheme();
	const { icon, onPress, positionAndSize, shape } = props;

	return (
		<TouchableOpacity
			onPress={onPress}
			style={[styles.navButtonOverContainer, positionAndSize]}
		>
			<LinearGradient
				colors={[...theme.gradients.main_button_gradient]}
				style={[styles.navButtonContainer, shape]}
			>
				<Image source={icon} style={styles.icon as StyleProp<ImageStyle>} />
			</LinearGradient>
		</TouchableOpacity>
	);
}

export default NavButton;
