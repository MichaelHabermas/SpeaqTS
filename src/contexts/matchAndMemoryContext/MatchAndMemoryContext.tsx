import { createContext } from 'react';
import { IMatchAndMemoryContext } from './IMatchAndMemoryContext';

export const MatchAndMemoryContext = createContext<IMatchAndMemoryContext>({} as IMatchAndMemoryContext);
