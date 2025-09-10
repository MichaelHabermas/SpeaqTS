import { assets } from '@/src/assets';
import { StyleSheetTypes, baseShadow, cardAspectRatio } from '@/src/styles/styles';
import { IGameCard } from '@/src/ts/interfaces/ICard';
import { imageStyleProps } from '@/src/ts/types/imageStyleProps';
import { getTabletResizeUnit } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

interface IUserCardProps {
  isChosen: boolean;
  card: IGameCard;
  onPress: (card: IGameCard) => void;
}

export const UserCard = ({ isChosen, card, onPress }: IUserCardProps): ReactElement => {
  const selectedCardStyle = (): StyleSheetTypes => (isChosen ? s.card_selected : {});

  return (
    <Pressable style={[s.c, selectedCardStyle()]} accessibilityLabel={card.cardText} onPress={(): void => onPress(card)}>
      <Image style={s.card_image} source={assets.cards.otherCards.cFront} />
      <Image style={s.card_image} source={card.image} />
    </Pressable>
  );
};

const cardStyle: imageStyleProps = {
  height: '100%',
  aspectRatio: cardAspectRatio,
  width: '100%',
  position: 'absolute',
  resizeMode: 'contain',
};

const s = StyleSheet.create({
  c: {
    ...baseShadow(), // Why doesn't the Android shadow work here?
    aspectRatio: cardAspectRatio,
    height: getTabletResizeUnit(10, 7),
    margin: -5,
  },
  card_image: cardStyle,
  card_selected: {
    height: getTabletResizeUnit(13, 10),
  },
});
