import { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { border } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { getResponsiveWidth } from '@/utils/responsive';

const { color } = defaultTheme;

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): ReactElement => {
    const { handleCardTap } = props;
    const { currentDeck } = useGameContext();

    return (
        <FlatList
            style={s.c_list}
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
    c_list: {
        // ...border(color.gold, 2),
        // width: '100%',
    },
    columnWrapperStyle: {
        // ...border(color.dodger_blue, 1),
        gap: cardGap,
    },
    contentContainerStyle: {
        // ...border(color.dodger_blue, 2),
        gap: cardGap,
        height: '100%',
        justifyContent: 'center',
        width: '100%',
    },
});
