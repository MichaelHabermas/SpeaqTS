import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameOverNavButtons } from 'components/gameOver/GameOverNavButtons';
import { Screen } from '@/components/Screen';
import { TriStarContainer } from '@/components/TriStarContainer';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IGameLevel } from '@/ts/interfaces/IGameLevel';
import { useTranslations } from '@/utils/translations/useTranslations';
import { flexCentered } from '@/styles/styles';
import { GameOverBanner } from '@/components/gameOver/GameOverBanner';
import { GameOverDetails } from '@/components/gameOver/GameOverDetails';

const GameOverScreen = (): ReactElement => {
    const { t } = useTranslations();
    const { gameSettings, levelOptions } = useAppContext();

    const { currentLevel, currentDeckName } = gameSettings;

    if (!currentLevel || !currentDeckName) {
        throw new Error('GOS: Current game setup lost.');
    }

    const nextLevel: number = currentLevel + 1;
    const currLevelText: string = `${t('level')} ${currentLevel}`;
    const translatedDeckName = t(`deck_names.${currentDeckName}`);
    const currDeckText: string = `${t('deck')}: ${translatedDeckName}`;
    const nextLevelText: string = `${t('next_level')}: ${nextLevel}`;
    const currentGameLevel: IGameLevel | undefined = levelOptions.find(({ level }) => Number(level) === currentLevel);

    return (
        <Screen darkScreen navButtonProps={{}}>
            <View style={s.c}>
                <GameOverBanner currLevelText={currLevelText} />
                <TriStarContainer stars={currentGameLevel?.stars ?? 0} />
                <GameOverDetails currDeckText={currDeckText} nextLevelText={nextLevelText} />
                <GameOverNavButtons />
            </View>
        </Screen>
    );
};

export default GameOverScreen;

const s = StyleSheet.create({
    c: {
        ...flexCentered,
    },
});
