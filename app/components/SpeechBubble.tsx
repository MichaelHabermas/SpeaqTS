import React, {useContext} from "react";
import {View, Image, ImageStyle, StyleProp} from "react-native";
import Text from "./Text";
import {IAppContext, ICharacter} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface ISpeechBubble {
	character: ICharacter;
	text: string;
}

const SpeechBubble = (props: ISpeechBubble): JSX.Element => {
	const { styles } = useContext<IAppContext>(AppContext);
	const { character, text } = props;

	return (
		<View style={styles.speaker}>
			<Image style={styles.speakerImage as StyleProp<ImageStyle>} source={character.image} />
			<View style={styles.speakerTextContainer}>
				<Text style={styles.speakerText}>{text}</Text>
			</View>
		</View>
	);
}

export default SpeechBubble;
