import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Deck } from '../../ts/enums/Deck';
import Text from '../Text';

// TODO: make these translation keys
// also, move me
const DeckNamesMap: Record<Deck, string> = {
    [Deck.Numbers1]: 'Numbers 1',
    [Deck.Numbers2]: 'Numbers 2',
    [Deck.Numbers3]: 'Numbers 3',
    [Deck.Animals1]: 'Animals 1',
    [Deck.Food1]: 'Food 1',
    [Deck.Feelings1]: 'Feelings 1',
    [Deck.Prepositions1]: 'Prepositions 1',
    [Deck.ShapesAndColors1]: 'Shapes and Colors 1',
};

interface DeckOptionProps {
    name: Deck;
}

export const DeckOption = ({ name }: DeckOptionProps): JSX.Element => {
    const { handleDeckSelection, gameSettings } = useAppContext();

    // TODO: Translate
    const deckName: string = DeckNamesMap[name];
    const textStyle = name === Deck.ShapesAndColors1 ? { ...s.deck_option_text, ...s.small_text } : s.deck_option_text;
    const isSelected: boolean = name === gameSettings.currentDeckName;

    return (
        <Pressable onPress={(): void => handleDeckSelection(name)}>
            <View style={[s.container, isSelected ? s.selected_container : s.not_selected_container]}>
                <Text style={textStyle}>{deckName}</Text>
            </View>
        </Pressable>
    );
};
