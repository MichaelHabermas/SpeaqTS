import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { View } from 'react-native';
import s from './_styles';
import { assets } from '@/assets';
import { DeckSelectionContainer } from '@/components/DeckSelectionContainer';
import { LevelSelectionContainer } from '@/components/LevelSelectionContainer';
import { MenuButton } from '@/components/MenuButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';

const LevelSelectScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { gameSettings } = useAppContext();

    // Level or Deck (TODO: coming soon game choice, will need to change)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    const showRightButton = !!gameSettings.currentLevel && !!gameSettings.currentDeckName;
    const navRightIcon = showRightButton ? assets.buttons.forwardIconDark : undefined;

    const handleGoBack = (): void => {
        router.replace(ScreenName.Start);
    };

    const handleStartGame = (): void => {
        router.replace(ScreenName.Greeting);
    };

    return (
        <Screen darkScreen>
            <View style={s.select_screen_container}>
                <View style={s.select_header}>
                    <ScreenHeader
                        title={t('level_select')}
                        navLeft={handleGoBack}
                        navLeftIcon={assets.buttons.backIconDark}
                        navRight={handleStartGame}
                        navRightIcon={navRightIcon}
                    />
                    <View style={s.selections}>
                        <MenuButton chosen={menuChoice} onPress={(): void => setMenuChoice(true)} titleKey={'level'} />
                        <MenuButton chosen={!menuChoice} onPress={(): void => setMenuChoice(false)} titleKey={'deck'} />
                    </View>
                </View>
                {menuChoice ? <LevelSelectionContainer /> : <DeckSelectionContainer />}
            </View>
        </Screen>
    );
};

export default LevelSelectScreen;
