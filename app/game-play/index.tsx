import { ReactElement } from 'react';
import { ProvideGameContext } from '@/contexts/gameContext/GameContextProvider';
import MatchAndMemory from '@/components/MatchAndMemory';

const GamePlayScreen = (): ReactElement => {
    return (
        <ProvideGameContext>
            <MatchAndMemory />
        </ProvideGameContext>
    );
};

export default GamePlayScreen;
