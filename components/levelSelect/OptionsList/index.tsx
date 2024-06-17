import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../AppText';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameOption } from '@/ts/interfaces/IGameOption';
import { useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, lockedOption, optionsGap, removedTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { Deck } from '@/ts/enums/Deck';
import { Game } from '@/ts/enums/Game';

const { color, font } = defaultTheme;

interface DeckOptionProps<T extends Deck | Game> {
    option: IGameOption<T>;
}

const isGameOption = (obj: IGameOption<Game | Deck>): obj is IGameOption<Game> =>
    obj.name !== undefined && Object.values(Game).includes((obj as IGameOption<Game>).name);

const isDeckOption = (obj: IGameOption<Game | Deck>): obj is IGameOption<Deck> =>
    obj.name !== undefined && Object.values(Deck).includes((obj as IGameOption<Deck>).name);

export const OptionsList = <T extends Deck | Game>({ option }: DeckOptionProps<T>): ReactElement => {
    const { name, unlocked } = option;
    const { t } = useTranslations();
    const { updateGameSettings, gameSettings } = useAppContext();

    const optionName: string = t(`game_option_names.${name}`);
    const isSelected: boolean = name === gameSettings.currentDeckName || name === gameSettings.currentGame;

    const handleCardPress = (): void => {
        if (unlocked) {
            if (isDeckOption(option)) {
                updateGameSettings({ currentDeckName: option.name });
            } else if (isGameOption(option)) {
                updateGameSettings({ currentGame: option.name });
            }
        }
    };

    return (
        <Pressable accessibilityLabel={optionName} style={s.c} onPress={handleCardPress}>
            <View accessibilityLabel={optionName} style={[s.deck_container, isSelected ? s.selected_container : s.not_selected_container]}>
                <AppText style={s.deck_option_text} fontSize={font.L}>
                    {optionName}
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
