import React from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { DeckName } from '../../contexts/appContext/IAppContext';
import Text from '../Text';

interface DeckOptionProps {
    name: DeckName;
    isSelected?: boolean;
}

export const DeckOption = ({ name, isSelected = false }: DeckOptionProps): JSX.Element => {
    const { handleDeckSelection } = useAppContext();
    return (
        <Pressable onPress={(): void => handleDeckSelection(name)}>
            <View style={{ marginHorizontal: 10 }}>
                <View style={[s.container, s.not_selected_container]}>
                    <Text style={s.deck_option_text}>{name}</Text>
                </View>
                {isSelected && (
                    <View style={[s.container, s.selected_container]}>
                        <Text style={s.deck_option_text}>{name}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};
