import React from 'react';
import { ScrollView, View } from 'react-native';

import s from './styles';
import { DeckName, IGameDeck } from '../../contexts/appContext/IAppContext';
import DeckOption from '../DeckOption';

interface IDeckSelectionContainer {
    handleDeckSelection: (deckName: DeckName) => void;
    deckCards: IGameDeck[];
}

const DeckSelectionContainer = (props: IDeckSelectionContainer): JSX.Element => {
    const { handleDeckSelection, deckCards } = props;

    return (
        <View style={s.deck_selection_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={s.deck_selection_sub_container}>
                    {deckCards.map((deck, index) => (
                        <DeckOption
                            key={index}
                            handleDeckSelection={handleDeckSelection}
                            name={deck.name}
                            isSelected={deck.isSelected}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

export default DeckSelectionContainer;
