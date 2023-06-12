import React from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { DeckName } from '../../ts/enums/DeckName';
import Text from '../Text';

const DeckNamesMap: Record<DeckName, string> = {
    [DeckName.Numbers1]: 'Numbers 1',
    [DeckName.Numbers2]: 'Numbers 2',
    [DeckName.Numbers3]: 'Numbers 3',
    [DeckName.Animals1]: 'Animals 1',
    [DeckName.Food1]: 'Food 1',
    [DeckName.Feelings1]: 'Feelings 1',
    [DeckName.Prepositions1]: 'Prepositions 1',
    [DeckName.ShapesAndColors1]: 'Shapes and Colors 1',
};

interface DeckOptionProps {
    name: DeckName;
    isSelected?: boolean;
}

export const DeckOption = ({ name, isSelected = false }: DeckOptionProps): JSX.Element => {
    const { handleDeckSelection } = useAppContext();

    const deckName = DeckNamesMap[name];
    const textStyle = name === DeckName.ShapesAndColors1 ? { ...s.deck_option_text, ...s.small_text } : s.deck_option_text;

    return (
        <Pressable onPress={(): void => handleDeckSelection(name)}>
            <View style={{ marginHorizontal: 10 }}>
                <View style={[s.container, s.not_selected_container]}>
                    <Text style={textStyle}>{deckName}</Text>
                </View>
                {isSelected && (
                    <View style={[s.container, s.selected_container]}>
                        <Text style={textStyle}>{deckName}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};
