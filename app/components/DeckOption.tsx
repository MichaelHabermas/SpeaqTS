import React, { useContext } from 'react';
import { Pressable, View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import Text from './Text';

// TODO: change all to press-able
const DeckOption = ({ name, handleDeckSelection, isSelected = false }): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Pressable onPress={() => handleDeckSelection(name)}>
            <View style={{ marginHorizontal: 10 }}>
                <View style={[styles.container, styles.notSelectedContainer]}>
                    <Text style={styles.deckOptionText}>{name}</Text>
                </View>
                {isSelected && (
                    <View style={[styles.container, styles.selectedContainer]}>
                        <Text style={styles.deckOptionText}>{name}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};

export default DeckOption;
