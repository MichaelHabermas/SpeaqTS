import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Language } from '@/ts/enums/Language';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getResponsiveHeight, getResponsiveWidth, getTabletResize } from '@/utils/responsive';
import { useTranslations } from '@/utils/translations/useTranslations';
import { MenuButton } from 'components/buttons/MenuButton';
import { LevelSelectionContainer } from 'components/levelSelect/LevelSelectionContainer';
import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { defaultTheme } from '@/styles/themes';
import { SelectionContainer } from '@/components/levelSelect/SelectionContainer';

const { baseUnit } = defaultTheme;

enum MenuChoice {
    Game,
    Deck,
    Level,
}

interface IProps {
    menuChoice: MenuChoice;
}

const ScreenContainer = ({ menuChoice }: IProps): ReactElement => {
    const { deckOptions, gameOptions } = useAppContext();

    switch (menuChoice) {
        case MenuChoice.Game:
            return <SelectionContainer options={gameOptions} />;
        case MenuChoice.Deck:
            return <SelectionContainer options={deckOptions} />;
        case MenuChoice.Level:
            return <LevelSelectionContainer />;
        default:
            throw new Error('Unhandled level select menu option.');
    }
};

const LevelSelectScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { gameSettings, userProfile } = useAppContext();

    // Level or Deck (TODO: coming soon game choice, will need to change)
    const [menuChoice, setMenuChoice] = useState<MenuChoice>(MenuChoice.Game);

    const showRightButton = !!gameSettings.currentLevel && !!gameSettings.currentDeckName;
    const navRightIcon = showRightButton ? assets.buttons.forwardIconDark : undefined;
    const fontSizeAdj = userProfile.userLanguage === Language.Spanish ? -(baseUnit / 3) : undefined;

    const handleGoBack = (): void => {
        router.replace(ScreenName.Start);
    };

    const handleStartGame = (): void => {
        router.replace(ScreenName.Greeting);
    };

    const updateMenuChoice = (choice: MenuChoice): void => {
        if (menuChoice !== choice) {
            setMenuChoice(choice);
        }
    };

    const navButtonProps = {
        navLeft: handleGoBack,
        navLeftIcon: assets.buttons.backIconDark,
        navRight: handleStartGame,
        navRightIcon,
    };

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <View style={s.select_screen_container}>
                <View style={s.select_header}>
                    <ScreenTitle title={t('level_select')} fontSizeAdj={fontSizeAdj} />
                    <View style={s.selections}>
                        <MenuButton
                            chosen={menuChoice === MenuChoice.Game}
                            onPress={(): void => updateMenuChoice(MenuChoice.Game)}
                            titleKey={'game'}
                        />
                        <MenuButton
                            chosen={menuChoice === MenuChoice.Deck}
                            onPress={(): void => updateMenuChoice(MenuChoice.Deck)}
                            titleKey={'deck'}
                        />
                        <MenuButton
                            chosen={menuChoice === MenuChoice.Level}
                            onPress={(): void => updateMenuChoice(MenuChoice.Level)}
                            titleKey={'level'}
                        />
                    </View>
                </View>
                <ScreenContainer menuChoice={menuChoice} />
            </View>
        </Screen>
    );
};

export default LevelSelectScreen;

const s = StyleSheet.create({
    select_header: {
        gap: getResponsiveWidth(2),
        height: getResponsiveHeight(getTabletResize(22, 20)),
        justifyContent: 'space-between',
    },
    select_screen_container: {
        flex: 1,
        justifyContent: 'space-between',
    },
    selections: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
});
