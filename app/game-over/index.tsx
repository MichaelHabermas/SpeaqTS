import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { assets } from '@/assets';
import { GameOverNavButtons } from 'components/gameOver/GameOverNavButtons';
import { Screen } from '@/components/Screen';
import { TriStarContainer } from '@/components/TriStarContainer';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameLevel } from '@/ts/interfaces/IGameLevel';
import { useTranslations } from '@/utils/translations/useTranslations';
import { centered, flexCentered, fullSize } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { spacing, font } = defaultTheme;

const GameOverBanner = (props: { currLevelText: string; completeText: string }): ReactElement => {
    return (
        <View style={s.banner_container}>
            <Image source={assets.menuAssets.blueBanner} style={s.blue_banner} />
            <View style={s.banner_text_container}>
                <AppText style={s.banner_text} fontSize={font.XL}>
                    {props.currLevelText}
                </AppText>
                <AppText style={s.banner_text} fontSize={font.XL}>
                    {props.completeText}
                </AppText>
            </View>
        </View>
    );
};

const GameOverDetails = (props: { currDeckText: string; nextLevelText: string }): ReactElement => {
    return (
        <View style={s.game_over_text_container}>
            <AppText style={s.game_over_text} fontSize={font.L}>
                {props.currDeckText}
            </AppText>
            <AppText style={s.game_over_text} fontSize={font.L}>
                {props.nextLevelText}
            </AppText>
        </View>
    );
};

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

    return (
        <Screen darkScreen navButtonProps={{}}>
            <View style={s.c}>
                <GameOverBanner currLevelText={currLevelText} completeText={completeText} />

                <TriStarContainer stars={currentGameLevel?.stars ?? 0} />

                <GameOverDetails currDeckText={currDeckText} nextLevelText={nextLevelText} />
            </View>
            <GameOverNavButtons />
        </Screen>
    );
};

export default GameOverScreen;

const blueBannerStyle: imageStyleProps = {
    // ...baseShadow(),
    bottom: 0,
    height: '80%',
    position: 'absolute',
    width: '100%',
};

const s = StyleSheet.create({
    banner_container: {
        height: '35%',
        width: '100%',
    },
    banner_text: {
        position: 'relative',
        textAlign: 'center',
    },
    banner_text_container: {
        ...centered,
        ...fullSize,
    },
    blue_banner: blueBannerStyle,
    c: {
        ...flexCentered,
        height: '80%',
    },
    game_over_text: {
        marginVertical: spacing.M, // TODO: remove all margins
    },
    game_over_text_container: {
        ...flexCentered,
        height: '45%',
        width: '100%',
    },
});
