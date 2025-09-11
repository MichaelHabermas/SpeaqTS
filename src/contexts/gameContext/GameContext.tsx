import { createContext } from 'react';
import { IGameContext } from './IGameContext';

export const GameContext = createContext<IGameContext>({} as IGameContext);
