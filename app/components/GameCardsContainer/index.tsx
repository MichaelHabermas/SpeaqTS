import React from 'react';
import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ICard } from '../../contexts/appContext/IAppContext';
import GameCard from '../GameCard';

interface IGameCardsContainer {
    deck: ICard[];
    handleCardTap: (cardText: string) => void;
}

const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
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

export default GameCardsContainer;
