import React from 'react';
import { FlatList, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { GameCard } from '../GameCard';

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
    const { handleCardTap } = props;

    const { currentDeck } = useAppContext();

    // prevent game board scroll. Remove View?
    return (
        <View style={s.game_cards_container}>
            <FlatList 
                keyExtractor={({ id }): string => id} 
                data={currentDeck}
                numColumns={3}
                contentContainerStyle={s.contentContainerStyle}
                columnWrapperStyle={s.columnWrapper}
                renderItem={({ item }): JSX.Element => <GameCard card={item} handleCardTap={handleCardTap} />}
            />
        </View>
    );
};
