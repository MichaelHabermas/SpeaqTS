import React, { useContext, useLayoutEffect, useRef } from 'react';
import { Animated, ImageStyle, Pressable, RegisteredStyle } from 'react-native';

import { assets } from '../assets';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ICard, Language } from '../contexts/appContext/IAppContext';

interface IGameCard {
    card: ICard;
    handleCardTap: (cardText: string) => void;
    deck: ICard[];
}

type AnimatedStyle =
    | false
    | RegisteredStyle<ImageStyle>
    | Animated.Value
    | Animated.AnimatedInterpolation
    | Animated.WithAnimatedObject<ImageStyle>
    | null
    | undefined;

const GameCard = (props: IGameCard): JSX.Element => {
    const { card, handleCardTap, deck } = props;
    const { styles, userProfile } = useContext<IAppContext>(AppContext);
    const flipAnimation = useRef(new Animated.Value(0)).current;

    let flipRotation = 0;
    flipAnimation.addListener(({ value }) => (flipRotation = value)); // TODO: this may need a removeEventListener cleanup. Ask Shawn

    useLayoutEffect(() => {
        flipToBack(flipAnimation);
    }, [deck]);

    const flipToFrontStyle: { transform: { rotateY: Animated.AnimatedInterpolation }[] } = {
        transform: [
            {
                rotateY: flipAnimation.interpolate({
                    inputRange: [0, 180],
                    outputRange: ['0deg', '180deg'],
                }),
            },
        ],
    };

    const flipToBackStyle: { transform: { rotateY: Animated.AnimatedInterpolation }[] } = {
        transform: [
            {
                rotateY: flipAnimation.interpolate({
                    inputRange: [0, 180],
                    outputRange: ['180deg', '360deg'],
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
            handleCardTap(card.languages[userProfile.languageToLearn ?? Language.English]);
        }
    };

    return (
        <Pressable style={styles.gameCardContainer} onPress={handleCardPress}>
            <Animated.Image
                style={{ ...styles.gameCardCard, ...flipToBackStyle } as AnimatedStyle}
                source={assets.cards.otherCards.cBack}
            />
            <Animated.Image
                style={{ ...styles.gameCardCard, ...styles.gameCardCardFront, ...flipToFrontStyle } as AnimatedStyle}
                source={assets.cards.otherCards.cFront}
            />
            <Animated.Image
                style={{ ...styles.gameCardCard, ...styles.gameCardCardFront, ...flipToFrontStyle } as AnimatedStyle}
                source={card.image}
            />
        </Pressable>
    );
};

export default GameCard;
