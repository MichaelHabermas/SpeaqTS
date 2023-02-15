import React from 'react';
import { View } from 'react-native';

import { ICard } from '../../contexts/appContext/IAppContext';
import GameCard from '../GameCard';
import s from './styles';

interface IGameCardsContainer {
    deck: ICard[];
    handleCardTap: (cardText: string) => void;
}

const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
    const { deck, handleCardTap } = props;

    return (
        <View style={s.game_cards_container}>
            {deck.map((card) => (
                <GameCard key={card.id} card={card} deck={deck} handleCardTap={handleCardTap} />
            ))}
        </View>
    );
};

export default GameCardsContainer;
