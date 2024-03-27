import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../AppText';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameDeck } from '@/ts/interfaces/IGameDeck';
import { useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, lockedOption, transparentTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, font, baseUnit } = defaultTheme;

interface DeckOptionProps {
    deckOption: IGameDeck;
}

export const DeckOption = ({ deckOption }: DeckOptionProps): ReactElement => {
    const { name, unlocked } = deckOption;
    const { t } = useTranslations();
    const { handleDeckSelection, gameSettings } = useAppContext();

    const deckName: string = t(`deck_names.${name}`);
    const isSelected: boolean = name === gameSettings.currentDeckName;

    const handleCardPress = (): void => {
        unlocked && handleDeckSelection(name);
    };

    return (
        <View style={s.container}>
            <Pressable style={s.container} onPress={handleCardPress}>
                <View style={[s.deck_container, isSelected ? s.selected_container : s.not_selected_container]}>
                    <AppText style={s.deck_option_text} fontSize={font.L}>
                        {deckName}
                    </AppText>
                </View>
                {!unlocked ? <View style={[s.deck_container, s.locked]} /> : null}
            </Pressable>
        </View>
    );
};

const s = StyleSheet.create({
    container: {
        // paddingHorizontal: 20,
    },
    deck_container: {
        borderRadius: 15,
        height: 70, // what is this
        justifyContent: 'center',
        width: '100%',
    },
    deck_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        // paddingHorizontal: baseUnit,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    locked: {
        ...lockedOption,
    },
    not_selected_container: {
        backgroundColor: color.white,
    },
    selected_container: {
        ...baseShadow(),
        backgroundColor: color.gold,
    },
});
