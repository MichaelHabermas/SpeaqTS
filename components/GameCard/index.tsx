import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { ReactElement, useEffect, useLayoutEffect, useRef } from 'react';
import { Animated, Pressable , StyleSheet } from 'react-native';
import { fullSize } from '@/styles/styles';
import { assets } from '@/assets';
import { IGameCard } from '@/ts/interfaces/ICard';
import { AnimatedStyle } from '@/ts/types/AnimatedStyle';

interface IGameCardProps {
    card: IGameCard;
    handleCardTap: (cardText: string) => void;
}

export const GameCard = (props: IGameCardProps): ReactElement => {
    const { card, handleCardTap } = props;

    const { currentDeck } = useGameContext();

    const flipAnimation = useRef(new Animated.Value(0)).current;

    const isHidden: boolean = card.isFlipped;
    const flipToFrontStyle: { transform: { rotateY: Animated.AnimatedInterpolation<string | number> }[] } = {
        transform: [{ rotateY: flipAnimation.interpolate({ inputRange: [0, 180], outputRange: ['0deg', '180deg'] }) }],
    };
    const frontStyle = { ...s.game_card, ...flipToFrontStyle, ...(isHidden && s.hidden_card) } as AnimatedStyle;

    useEffect(() => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        let flipRotation = 0;
        const listenerId = flipAnimation.addListener(({ value }) => (flipRotation = value));
        return () => flipAnimation.removeListener(listenerId);
    }, []);

    useLayoutEffect(() => {
        flipToBack(flipAnimation);
    }, [currentDeck]);

    const flipToBackStyle: AnimatedStyle = {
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
        <Pressable style={s.pressable_container} onPress={handleValidCardFlip}>
            <Animated.Image style={flipToBackStyle} source={assets.cards.otherCards.cBack} />
            <Animated.Image style={frontStyle} source={assets.cards.otherCards.cFront} />
            <Animated.Image style={frontStyle} source={card.image} />
        </Pressable>
    );
};

const s = StyleSheet.create({
    game_card: {
        // ...border(color.gold, 3),
        ...fullSize,
        backfaceVisibility: 'hidden',
        // height: 200,
        position: 'absolute',
        // width: '100%',
    },
    hidden_card: {
        opacity: 0,
    },
    pressable_container: {
        // aspectRatio: .7,
        // ...baseShadow(), // Why doesn't the Android shadow work here?
        // height: '100%',
        // height: 200,
        // width: '30%',
        // width: 100,
    },
});
