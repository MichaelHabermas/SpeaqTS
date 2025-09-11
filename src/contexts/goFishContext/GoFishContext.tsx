import { createContext } from 'react';
import { IGoFishContext } from './IGoFishContext';

export const GoFishContext = createContext<IGoFishContext>({} as IGoFishContext);
