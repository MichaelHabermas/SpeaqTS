import React from 'react';
import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { GameCard } from '../GameCard';

interface IGameCardsContainer {
    handleCardTap: (cardText: string) => void;
}

export const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
    const { handleCardTap } = props;

    const { currentDeck } = useAppContext();

    return (
        <View style={s.game_cards_container}>
            {currentDeck.map((card) => (
                <GameCard key={card.id} card={card} handleCardTap={handleCardTap} />
            ))}
        </View>
    );
};
