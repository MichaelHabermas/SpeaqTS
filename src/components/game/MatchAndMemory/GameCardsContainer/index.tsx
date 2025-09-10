import { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/src/contexts/gameContext/GameContextProvider';
import { cardGap } from '@/src/styles/styles';

export const GameCardsContainer = (): ReactElement => {
  const { currentDeck } = useGameContext();

  // const cardHeight = useMemo(() => (getResponsiveHeight(80) - maxNavBtnSize) * 0.22, []);
  // const cardWidth = useMemo(() => cardHeight * cardAspectRatio, [cardHeight]);
  return (
    <FlatList
      keyExtractor={({ id }): string => id}
      data={currentDeck}
      numColumns={3}
      contentContainerStyle={s.contentContainerStyle}
      columnWrapperStyle={s.columnWrapperStyle}
      scrollEnabled={false}
      renderItem={({ item }): ReactElement => <GameCard card={item} />}
    />
  );
};

const s = StyleSheet.create({
  columnWrapperStyle: {
    gap: cardGap,
  },
  contentContainerStyle: {
    gap: cardGap,
    height: '100%',
    justifyContent: 'center',
  },
});
