import { useContext } from 'react';
import { IGameContext } from './IGameContext';
import { GameContext } from './GameContext';

export const useGameContext = (): IGameContext => {
  return useContext(GameContext);
};
