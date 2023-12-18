import { ReactElement } from 'react';
import { FlatList } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { GameCard } from '../GameCard';

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): ReactElement => {
    const { handleCardTap } = props;
    const { currentDeck } = useAppContext();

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
