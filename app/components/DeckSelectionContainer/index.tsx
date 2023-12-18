import { ReactElement } from 'react';
import { FlatList, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { DeckOption } from '../DeckOption';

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
