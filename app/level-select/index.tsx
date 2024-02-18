import { useRouter } from 'expo-router';
import { ReactElement, useEffect, useState } from 'react';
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

    const { gameSettings, resetGame, isGameInPlay } = useAppContext();

    // Level or Deck (TODO: coming soon game choice, will need to change)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    const handleGoBack = (): void => {
        router.push(ScreenName.Start);
    };

    const handleStartGame = (): void => {
        isGameInPlay.current = true;
        router.push(ScreenName.GamePlay);
        resetGame();
    };

    useEffect(() => {
        console.log('LevelSelectScreen');
    }, []);

    return (
        <Screen darkScreen>
            <ScreenHeader
                showTitle
                title={t('level_select')}
                showLeftButton
                navLeft={handleGoBack}
                navLeftIcon={assets.buttons.backIconDark}
                showRightButton={!!gameSettings.currentLevel && !!gameSettings.currentDeckName}
                navRight={handleStartGame}
                navRightIcon={assets.buttons.forwardIconDark}
            />
            <View style={s.selections}>
                <MenuButton chosen={menuChoice} onPress={(): void => setMenuChoice(true)} titleKey={'level'} />
                <MenuButton chosen={!menuChoice} onPress={(): void => setMenuChoice(false)} titleKey={'deck'} />
            </View>
            {menuChoice ? <LevelSelectionContainer /> : <DeckSelectionContainer />}
        </Screen>
    );
};

export default LevelSelectScreen;
