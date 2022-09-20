import React, {useContext} from "react";
import { Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Text, {Font} from "./Text";
import {ITheme, useTheme} from "../styles/config/themes";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

export interface IButtonProps {
	color?: string;
	onPress: any;
	title: string;
	style?: any;
}

const ButtonMain = (props: IButtonProps): JSX.Element => {
	const theme: ITheme = useTheme();
	const { color = theme.color.gold, onPress, style, title = 'PRESS' } = props;

	const { styles } = useContext<IAppContext>(AppContext);

	return (
		<Pressable
			style={[styles.mainButton, { backgroundColor: color }, style]}
			onPress={onPress}
		>
			<LinearGradient
				colors={[...theme.gradients.main_button_gradient]}
				style={styles.button}
			>
				<Text style={styles.text} fontFam={Font.alfa} >
					{title}
				</Text>
			</LinearGradient>
		</Pressable>
	);
}

export default ButtonMain;
