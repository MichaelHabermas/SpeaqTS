import { ReactElement } from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Deck } from '../../ts/enums/Deck';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { useTranslations } from '../../utils/translations/useTranslations';
import Text from '../Text';

interface DeckOptionProps {
    deckOption: IGameDeck;
}

export const DeckOption = ({ deckOption }: DeckOptionProps): ReactElement => {
    const { name, unlocked } = deckOption;
    const { t } = useTranslations();
    const { handleDeckSelection, gameSettings } = useAppContext();

    const deckName: string = t(`deck_names.${name}`);
    const textStyle = name === Deck.ShapesAndColors1 ? { ...s.deck_option_text, ...s.small_text } : s.deck_option_text; // TODO: I hate this
    const isSelected: boolean = name === gameSettings.currentDeckName;

    const handleCardPress = (): void => {
        unlocked && handleDeckSelection(name);
    };

    return (
        <View style={s.container}>
            <Pressable style={s.container} onPress={handleCardPress}>
                <View style={[s.deck_container, isSelected ? s.selected_container : s.not_selected_container]}>
                    <Text style={textStyle}>{deckName}</Text>
                </View>
                {!unlocked ? <View style={[s.deck_container, s.locked]} /> : null}
            </Pressable>
        </View>
    );
};
