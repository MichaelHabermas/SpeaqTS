import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Deck } from '../../ts/enums/Deck';
import Text from '../Text';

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
    isSelected?: boolean;
}

export const DeckOption = ({ name, isSelected }: DeckOptionProps): JSX.Element => {
    const { handleDeckSelection } = useAppContext();

    const deckName = DeckNamesMap[name];
    const textStyle = name === Deck.ShapesAndColors1 ? { ...s.deck_option_text, ...s.small_text } : s.deck_option_text;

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
