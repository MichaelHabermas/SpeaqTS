import { cardGap, fullSize } from '@/styles/styles';
import { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';

export const GameCardsContainer = (): ReactElement => {
    const { currentDeck } = useGameContext();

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
        ...fullSize,
        gap: cardGap,
        justifyContent: 'center',
    },
});
