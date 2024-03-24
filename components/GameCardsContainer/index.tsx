import { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { border } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): ReactElement => {
    const { handleCardTap } = props;
    const { currentDeck } = useGameContext();

    return (
        <FlatList
            style={s.container}
            keyExtractor={({ id }): string => id}
            data={currentDeck}
            // horizontal
            numColumns={3}
            contentContainerStyle={s.contentContainerStyle}
            // columnWrapperStyle={s.columnWrapperStyle}
            scrollEnabled={false}
            renderItem={({ item }): ReactElement => <GameCard card={item} handleCardTap={handleCardTap} />}
        />
    );
};

const cardGap = 10;

// const h = (100 - 10) / 4;
// console.log('h', h);

const s = StyleSheet.create({
    // columnWrapperStyle: {
    //     ...border(color.red, 3),
    //     // gap: cardGap,
    //     // height: `${h}%`
    //     // height: '30%',
    //     width: 500,
    // },
    container: {
        // ...border(color.gold, 3),
        width: '100%', //
    },
    contentContainerStyle: {
        // ...border(color.dodger_blue, 3),
        alignItems: 'center',
        // gap: cardGap,
        height: '100%',
        // padding: '5%'
        // justifyContent: 'center',
    },
});
