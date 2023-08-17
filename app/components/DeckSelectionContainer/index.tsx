import { View } from 'react-native';
import { FlashList } from "@shopify/flash-list";

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { DeckOption } from '../DeckOption';

export const DeckSelectionContainer = (): JSX.Element => {
    const { deckOptions } = useAppContext();

    return (
        <View style={s.deck_selection_container}>
            <FlashList 
                keyExtractor={({ name }): string => name}
                data={deckOptions}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }): JSX.Element => <DeckOption name={item.name} isSelected={item.isSelected} />}
                estimatedItemSize={10}
            />
        </View>
    );
};
