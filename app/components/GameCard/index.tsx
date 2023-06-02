import React, { useLayoutEffect, useRef } from 'react';
import { Animated, ImageStyle, Platform, Pressable, RegisteredStyle, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ICard, Language } from '../../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../../styles/config/styles';

interface IGameCard {
    card: ICard;
    handleCardTap: (cardText: string) => void;
}

type AnimatedStyle =
    | false
    | RegisteredStyle<ImageStyle>
    | Animated.Value
    | Animated.AnimatedInterpolation
    | Animated.WithAnimatedObject<ImageStyle>
    | null
    | undefined;

export const GameCard = (props: IGameCard): JSX.Element => {
    const { card, handleCardTap } = props;

    const { userProfile, currentDeck } = useAppContext();

    const flipAnimation = useRef(new Animated.Value(0)).current;
    // TODO: type me please
    const isHidden: StyleSheetTypes | boolean = Platform.OS === 'android' && card.isFlipped && s.hidden_card;

    let flipRotation = 0;

    // TODO: this may need a removeEventListener cleanup. Ask Shawn Shawn: console log then see if it stops
    flipAnimation.addListener(({ value }) => (flipRotation = value));

    useLayoutEffect(() => {
        flipToBack(flipAnimation);
    }, [currentDeck]);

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

    function flipToBack(flipAnimationProp: Animated.Value): void {
        Animated.timing(flipAnimationProp, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }

    const handleValidCardFlip = (): void => {
        if (!card.isFlipped) {
            flipToFront(flipAnimation);
            card.isFlipped = true;
            handleCardTap(card.languages[userProfile.languageToLearn ?? Language.English]);
        }
    };

    return (
        <View style={s.game_card_container} >
            <Pressable onPress={handleValidCardFlip}>
                <Animated.Image
                    style={{ ...s.game_card, ...flipToBackStyle } as AnimatedStyle}
                    source={assets.cards.otherCards.cBack}
                />
                <Animated.Image
                    style={
                    {
                        ...s.game_card,
                        ...s.game_card_front,
                        ...flipToFrontStyle,
                        ...isHidden,
                    } as AnimatedStyle
                    }
                    source={assets.cards.otherCards.cFront}
                />
                <Animated.Image
                    style={
                    {
                        ...s.game_card,
                        ...s.game_card_front,
                        ...flipToFrontStyle,
                        ...isHidden,
                    } as AnimatedStyle
                    }
                    source={card.image}
                />
            </Pressable>
        </View>
    );
};
