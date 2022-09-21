import React, {useContext, useLayoutEffect, useRef} from "react";
import {Animated, ImageStyle, Pressable, RegisteredStyle, StyleSheet} from "react-native";
import cardFront from "../assets/cards/card_front.png";
import cardBack from "../assets/cards/card_back.png";
import {IAppContext, ICard} from "../contexts/appContext/IAppContext";
import AppContext from "../contexts/appContext/appContext";

interface IGameCard {
	card: ICard;
	handleCardTap; // TODO: type this properly, do we need this?
	deck: ICard[];
}
type AnimatedStyle = false | RegisteredStyle<ImageStyle> | Animated.Value | Animated.AnimatedInterpolation | Animated.WithAnimatedObject<ImageStyle> | null | undefined;


// const GameCard = ({ card, handleCardTap, deck, languageToLearn }): JSX.Element => {
const GameCard = (props: IGameCard): JSX.Element => {
	const { card, handleCardTap, deck } = props;
	// TODO: we may need to do this as state instead of props
	const { styles } = useContext<IAppContext>(AppContext);
	const flipAnimation = useRef(new Animated.Value(0)).current;

	let flipRotation: number = 0;
	flipAnimation.addListener(({ value }) => (flipRotation = value));

	useLayoutEffect(() => {
		flipToBack(flipAnimation);
	}, [deck]);

	const flipToFrontStyle: {transform: {rotateY: Animated.AnimatedInterpolation}[]} = {
		transform: [
			{
				rotateY: flipAnimation.interpolate({
					inputRange: [0, 180],
					outputRange: ["0deg", "180deg"],
				}),
			},
		],
	};

	const flipToBackStyle: {transform: {rotateY: Animated.AnimatedInterpolation}[]} = {
		transform: [
			{
				rotateY: flipAnimation.interpolate({
					inputRange: [0, 180],
					outputRange: ["180deg", "360deg"],
				}),
			},
		],
	};

	const flipToFront = (flipAnimationProp: Animated.Value): void => {
		Animated.timing(flipAnimationProp, {
			toValue: 180,
			duration: 200,
			useNativeDriver: true,
		}).start();
	};

	const flipToBack = (flipAnimationProp: Animated.Value): void => {
		Animated.timing(flipAnimationProp, {
			toValue: 0,
			duration: 200,
			useNativeDriver: true,
		}).start();
	};

	const handleCardPress = (): void => {
		if (!card.isFlipped) {
			flipToFront(flipAnimation);
			card.isFlipped = true;
			// TODO: Get this working
			// handleCardTap(card.languages[languageToLearn]);
		}
	};

	return (
		<Pressable style={styles.gameCardContainer} onPress={handleCardPress}>
			<Animated.Image
				style={{ ...styles.gameCardCard, ...flipToBackStyle } as AnimatedStyle}
				source={cardBack}
			/>
			<Animated.Image
				style={{ ...styles.gameCardCard, ...styles.gameCardCardFront, ...flipToFrontStyle } as AnimatedStyle}
				source={cardFront}
			/>
			<Animated.Image
				style={{ ...styles.gameCardCard, ...styles.gameCardCardFront, ...flipToFrontStyle } as AnimatedStyle}
				source={card.image}
			/>
		</Pressable>
	);
}

export default GameCard;
