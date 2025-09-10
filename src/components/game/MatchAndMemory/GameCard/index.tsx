import { useGameContext } from '@/src/contexts/gameContext/GameContextProvider';
import { ReactElement, useLayoutEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';
import { cardAspectRatio, fullSize, maxNavBtnSize } from '@/src/styles/styles';
import { assets } from '@/src/assets';
import { IGameCard } from '@/src/ts/interfaces/ICard';
import { AnimatedStyle } from '@/src/ts/types/AnimatedStyle';
import { getResponsiveHeight } from '@/src/utils/responsive';
import { useMatchAndMemoryContext } from '@/src/contexts/matchAndMemoryContext/MatchAndMemoryContextProvider';

const cardHeight: number = (getResponsiveHeight(80) - maxNavBtnSize) * 0.22;

interface IGameCardProps {
  card: IGameCard;
}

export const GameCard = ({ card }: IGameCardProps): ReactElement => {
  const { currentDeck } = useGameContext();
  const { handleCardTap } = useMatchAndMemoryContext();

  const flipAnimation = useRef<Animated.Value>(new Animated.Value(0)).current;

  const isHidden: boolean = card.isFlipped;
  const flipToFrontStyle: { transform: { rotateY: Animated.AnimatedInterpolation<string | number> }[] } = {
    transform: [{ rotateY: flipAnimation.interpolate({ inputRange: [0, 180], outputRange: ['0deg', '180deg'] }) }],
  };
  const frontStyle = { ...s.game_card, ...flipToFrontStyle, ...(isHidden && s.hidden_card) } as AnimatedStyle;

  useLayoutEffect(() => flipToBack(flipAnimation), [currentDeck]);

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
    <Pressable accessibilityLabel={card.cardText} style={s.pressable_container} onPress={handleValidCardFlip}>
      <Animated.Image style={[flipToBackStyle, s.card_back]} source={assets.cards.otherCards.cBack} />
      <Animated.Image style={frontStyle} source={assets.cards.otherCards.cFront} />
      <Animated.Image style={frontStyle} source={card.image} />
    </Pressable>
  );
};

const s = StyleSheet.create({
  card_back: {
    aspectRatio: cardAspectRatio,
    height: cardHeight,
  },
  game_card: {
    ...fullSize,
    backfaceVisibility: 'hidden',
    height: cardHeight,
    position: 'absolute',
  },
  hidden_card: {
    opacity: 0,
  },
  pressable_container: {
    // ...baseShadow(), // Why doesn't the Android shadow work here?
    aspectRatio: cardAspectRatio,
    height: cardHeight,
  },
});
