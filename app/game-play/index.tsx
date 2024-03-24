import { ReactElement } from 'react';
import { ProvideGameContext } from '@/contexts/gameContext/GameContextProvider';
import { MatchAndMemory } from '@/components/gameComponent/MatchAndMemory';
import { Game } from '@/ts/enums/Game';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';

const getCurrentGameComponent = (currentGame: Game): ReactElement => {
    switch (currentGame) {
        case Game.MatchAndMemory:
            return <MatchAndMemory />;
        case Game.GoFish:
        default:
            throw new Error('Unhandled game configuration.');
    }
};

const GamePlayScreen = (): ReactElement => {
    const { gameSettings } = useAppContext();

    const currentGameComponent = getCurrentGameComponent(gameSettings.currentGame);

    return (
        <ProvideGameContext>
            {currentGameComponent}
        </ProvideGameContext>
    );
};

export default GamePlayScreen;
