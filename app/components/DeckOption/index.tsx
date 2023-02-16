import React from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import Text from '../Text';

// TODO: add interface for props
const DeckOption = ({ name, handleDeckSelection, isSelected = false }): JSX.Element => {
    return (
        <Pressable onPress={() => handleDeckSelection(name)}>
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

export default DeckOption;
