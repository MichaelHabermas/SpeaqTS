import { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { getResponsiveWidth } from '@/utils/responsive';

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): ReactElement => {
    const { handleCardTap } = props;
    const { currentDeck } = useGameContext();

    return (
        <FlatList
            keyExtractor={({ id }): string => id}
            data={currentDeck}
            numColumns={3}
            contentContainerStyle={s.contentContainerStyle}
            columnWrapperStyle={s.columnWrapperStyle}
            scrollEnabled={false}
            renderItem={({ item }): ReactElement => <GameCard card={item} handleCardTap={handleCardTap} />}
        />
    );
};

const cardGap = getResponsiveWidth(1);

const s = StyleSheet.create({
    columnWrapperStyle: {
        gap: cardGap,
    },
    contentContainerStyle: {
        gap: cardGap,
        height: '100%',
        justifyContent: 'center',
        width: '100%',
    },
});
