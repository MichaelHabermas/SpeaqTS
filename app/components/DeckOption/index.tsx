import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Deck } from '../../ts/enums/Deck';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { DeckNamesMap } from '../../utils/DeckNamesMap';
import { useTranslations } from '../../utils/translations/useTranslations';
import Text from '../Text';

interface DeckOptionProps {
    deckOption: IGameDeck;
}

export const DeckOption = ({ deckOption }: DeckOptionProps): JSX.Element => {
    const { name, unlocked } = deckOption;
    const { t } = useTranslations();
    const { handleDeckSelection, gameSettings } = useAppContext();

    const deckName: string = t(`deck_names.${DeckNamesMap[name]}`);
    const textStyle = name === Deck.ShapesAndColors1 ? { ...s.deck_option_text, ...s.small_text } : s.deck_option_text;
    const isSelected: boolean = name === gameSettings.currentDeckName;

    return (
        <View>
            <Pressable onPress={(): void => handleDeckSelection(name)}>
                <View style={[s.container, isSelected ? s.selected_container : s.not_selected_container]}>
                    <Text style={textStyle}>{deckName}</Text>
                </View>
            </Pressable>
            {!unlocked && <View style={[s.container, s.locked]} />}
        </View>
    );
};
