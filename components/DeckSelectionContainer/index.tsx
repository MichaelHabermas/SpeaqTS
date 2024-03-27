import { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { DeckOption } from '../DeckOption';
import { selectionContainer } from '@/styles/styles';

export const DeckSelectionContainer = (): ReactElement => {
    const { deckOptions } = useAppContext();

    return (
        <View style={s.deck_selection_container}>
            <FlatList
                keyExtractor={({ name }): string => name}
                data={deckOptions}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }): ReactElement => <DeckOption deckOption={item} />}
            />
        </View>
    );
};

const s = StyleSheet.create({
    deck_selection_container: {
        ...selectionContainer,
    },
});
