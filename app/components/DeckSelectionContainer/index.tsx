import React from 'react';
import { ScrollView, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import DeckOption from '../DeckOption';

const DeckSelectionContainer = (): JSX.Element => {

    const { deckOptions, handleDeckSelection } = useAppContext();

    return (
        <View style={s.deck_selection_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={s.deck_selection_sub_container}>
                    {deckOptions.map((deck) => (
                        <DeckOption
                            key={deck.name}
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
