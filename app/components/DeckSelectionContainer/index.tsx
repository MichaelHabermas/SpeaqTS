import React from 'react';
import { ScrollView, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { DeckOption } from '../DeckOption';

export const DeckSelectionContainer = (): JSX.Element => {
    const { deckOptions } = useAppContext();

    return (
        <View style={s.deck_selection_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={s.deck_selection_sub_container}>
                    {deckOptions.map((deck) => (
                        <DeckOption key={deck.name} name={deck.name} isSelected={deck.isSelected} />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};
