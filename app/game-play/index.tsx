import { AppLoading } from '@/components/AppLoading';
import { GoFish } from '@/components/gameComponent/GoFish';
import { ReactElement } from 'react';
import { ProvideGameContext } from '@/contexts/gameContext/GameContextProvider';
import { MatchAndMemory } from '@/components/gameComponent/MatchAndMemory';
import { Game } from '@/ts/enums/Game';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';

const getCurrentGameComponent = (currentGame: Game): ReactElement => {
    switch (currentGame) {
        case Game.MatchAndMemory:
            // return <MatchAndMemory />;
            return <GoFish />;
        case Game.GoFish: // return <GoFish />;
        default:
            throw new Error('Unhandled game configuration.');
    }
};

const GamePlayScreen = (): ReactElement => {
    const { userProfile, gameSettings, levels } = useAppContext();

    const currentGameComponent = getCurrentGameComponent(gameSettings.currentGame);
    const { currentDeckName, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    if (!currentDeckName || !currentLevel || !languageToLearn || !levels) {
        return <AppLoading />;
    }

    return <ProvideGameContext>{currentGameComponent}</ProvideGameContext>;
};

export default GamePlayScreen;
