import React, {useContext} from "react";
import {
	View,
	Image,
	StyleProp,
	ImageStyle,
	TouchableOpacity,
} from "react-native";
import Text, {Font} from "./Text";
import { assets } from "../assets";
import {IAppContext} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface IHelpMenuItem {
	card: any;
	onPress: () => any;
	fontFam?: Font;
}

const HelpMenuItem = (props: IHelpMenuItem): JSX.Element => {
	const { card, onPress, fontFam = Font.bowlby } = props;

	const {styles} = useContext<IAppContext>(AppContext);

	return (
		<TouchableOpacity onPress={onPress}>
			<View style={styles.helpMenuItemContainer}>
				<View style={styles.textContainer}>
					<Text fontFam={fontFam} style={styles.helpMenuItemText}>
						{card.name}
					</Text>
				</View>
				<View style={styles.card}>
					<Image
						style={styles.cardImage as StyleProp<ImageStyle>}
						source={assets.cards.otherCards.cFront}
					/>
					<Image style={styles.cardImage as StyleProp<ImageStyle>} source={card.image}/>
				</View>
			</View>
		</TouchableOpacity>
	);
}

export default HelpMenuItem;
