import React, { useContext } from 'react';
import { View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ICard } from '../contexts/appContext/IAppContext';
import GameCard from './GameCard';

interface IGameCardsContainer {
    deck: ICard[];
    handleCardTap: (cardText: string) => void; // TODO: fix this should be a function type
}

const GameCardsContainer = (props: IGameCardsContainer): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);
    const { deck, handleCardTap } = props;

    return (
        <View style={styles.gameCardsContainerContainer}>
            {deck.map((card) => (
                <GameCard key={card.id} card={card} deck={deck} handleCardTap={handleCardTap} />
            ))}
        </View>
    );
};

export default GameCardsContainer;
