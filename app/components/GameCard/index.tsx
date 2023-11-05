import { useEffect, useLayoutEffect, useRef } from 'react';
import { Animated, ImageStyle, Pressable, RegisteredStyle, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IGameCard } from '../../ts/interfaces/ICard';

type AnimatedStyle =
    | false
    | RegisteredStyle<ImageStyle>
    | Animated.Value
    | Animated.AnimatedInterpolation<string | number>
    | Animated.WithAnimatedObject<ImageStyle>
    | null
    | undefined;

interface IGameCardProps {
    card: IGameCard;
    handleCardTap: (cardText: string) => void;
}

export const GameCard = (props: IGameCardProps): JSX.Element => {
    const { card, handleCardTap } = props;

    const { currentDeck } = useAppContext();

    const flipAnimation = useRef(new Animated.Value(0)).current;

    // TODO: type me please
    const isHidden: boolean = card.isFlipped;

    // TODO: this may need a removeEventListener cleanup. Ask Shawn: console log then see if it stops
    // flipAnimation.addListener(({ value }) => (flipRotation = value));

    useEffect(() => {
        let flipRotation = 0;
        const listenerId = flipAnimation.addListener(({ value }) => (flipRotation = value));
        return () => flipAnimation.removeListener(listenerId);
    }, []);

    useLayoutEffect(() => {
        flipToBack(flipAnimation);
    }, [currentDeck]);

    const flipToFrontStyle: { transform: { rotateY: Animated.AnimatedInterpolation<string | number> }[] } = {
        transform: [
            {
                rotateY: flipAnimation.interpolate({
                    inputRange: [0, 180],
                    outputRange: ['0deg', '180deg'],
                }),
            },
        ],
    };

    const flipToBackStyle: { transform: { rotateY: Animated.AnimatedInterpolation<string | number> }[] } = {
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
            handleCardTap(card.cardText);
        }
    };

    return (
        <View style={s.game_card_container}>
            <Pressable onPress={handleValidCardFlip}>
                <Animated.Image
                    style={{ ...flipToBackStyle } as AnimatedStyle}
                    source={assets.cards.otherCards.cBack}
                />
                <Animated.Image
                    style={
                        {
                            ...s.game_card,
                            ...s.game_card_front,
                            ...flipToFrontStyle,
                            ...(isHidden && s.hidden_card),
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
                            ...(isHidden && s.hidden_card),
                        } as AnimatedStyle
                    }
                    source={card.image}
                />
            </Pressable>
        </View>
    );
};
