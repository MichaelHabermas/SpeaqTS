import { FlashList } from '@shopify/flash-list';
import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Deck } from '../../ts/enums/Deck';
import { DeckOption } from '../DeckOption';

export const DeckSelectionContainer = (): JSX.Element => {
    const { deckOptions, gameSettings } = useAppContext();

    const currDeck: Deck | null = gameSettings.currentDeckName;

    return (
        <View style={s.deck_selection_container}>
            <FlashList
                keyExtractor={({ name }): string => name}
                data={deckOptions}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={10}
                renderItem={({ item }): JSX.Element => (<DeckOption name={item.name} />)}
            />
        </View>
    );
};
