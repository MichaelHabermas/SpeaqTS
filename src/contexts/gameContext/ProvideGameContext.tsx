import { PropsWithChildren, ReactElement } from 'react';
import { useProvideGame } from './useProvideGame';
import { IGameContext } from './IGameContext';
import { GameContext } from './GameContext';

export const ProvideGameContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: IGameContext = useProvideGame();
  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
};
