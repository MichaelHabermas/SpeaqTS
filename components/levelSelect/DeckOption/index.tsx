import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../AppText';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameDeck } from '@/ts/interfaces/IGameDeck';
import { useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, lockedOption, optionsGap, removedTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, font } = defaultTheme;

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
        <Pressable accessibilityLabel={deckName} style={s.c} onPress={handleCardPress}>
            <View accessibilityLabel={deckName} style={[s.deck_container, isSelected ? s.selected_container : s.not_selected_container]}>
                <AppText style={s.deck_option_text} fontSize={font.L}>
                    {deckName}
                </AppText>
            </View>
            {!unlocked ? <View style={[s.deck_container, s.locked]} /> : null}
        </Pressable>
    );
};

const s = StyleSheet.create({
    c: {
        // TODO: how to allow shadow without padding?
        paddingHorizontal: optionsGap,
    },
    deck_container: {
        borderRadius: 15,
        justifyContent: 'center',
        paddingHorizontal: 10,
        paddingVertical: 10,
        width: '100%',
    },
    deck_option_text: {
        ...removedTextShadow,
        color: color.light_blue,
        textAlign: 'center',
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
