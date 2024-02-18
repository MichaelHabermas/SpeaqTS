import AppText from '@/components/Text';
import { ReactElement, useEffect } from 'react';
import { Image, View } from 'react-native';
import s from './_styles';
import { assets } from '@/assets';
import { GameOverNavButtons } from '@/components/GameOverNavButtons';
import { Screen } from '@/components/Screen';
import { TriStarContainer } from '@/components/TriStarContainer';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameLevel } from '@/ts/interfaces/IGameLevel';
import { useTranslations } from '@/utils/translations/useTranslations';

const GameOverScreen = (): ReactElement => {
    const { t } = useTranslations();
    const { gameSettings, levelOptions } = useAppContext();

    const currLevel: number | null = gameSettings.currentLevel;

    if (!currLevel || !gameSettings.currentDeckName) {
        throw new Error('Current level number not set.');
    }

    const nextLevel: number = currLevel + 1;
    const currLevelText: string = `${t('level')} ${currLevel}`;
    const completeText: string = `${t('complete')}`;
    const translatedDeckName = t(`deck_names.${gameSettings.currentDeckName}`);
    const currDeckText: string = `${t('deck')}: ${translatedDeckName}`;
    const nextLevelText: string = `${t('next_level')}: ${nextLevel}`;
    const currentGameLevel: IGameLevel | undefined = levelOptions.find(({ level }) => Number(level) === currLevel);

    useEffect(() => {
        console.log('GameOverScreen');
    }, []);

    return (
        <Screen darkScreen>
            <View style={s.game_over_info_container}>
                <View style={s.banner_container}>
                    <Image source={assets.menuAssets.blueBanner} style={s.blue_banner} />
                    <View style={s.banner_text_container}>
                        <AppText style={s.banner_text}>{currLevelText}</AppText>
                        <AppText style={s.banner_text}>{completeText}</AppText>
                    </View>
                </View>

                <TriStarContainer stars={currentGameLevel?.stars ?? 0} />

                <View style={s.game_over_text_container}>
                    <AppText style={s.game_over_text}>{currDeckText}</AppText>
                    <AppText style={s.game_over_text}>{nextLevelText}</AppText>
                </View>
            </View>
            <GameOverNavButtons />
        </Screen>
    );
};

export default GameOverScreen;
