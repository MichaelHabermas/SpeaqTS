import { ReactElement } from 'react';
import { FlatList } from 'react-native';
import s from './styles';
import { GameCard } from '../GameCard';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';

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
            numColumns={3}
            contentContainerStyle={s.contentContainerStyle}
            columnWrapperStyle={s.columnWrapper}
            scrollEnabled={false}
            renderItem={({ item }): ReactElement => <GameCard card={item} handleCardTap={handleCardTap} />}
        />
    );
};
