import { useContext } from 'react';
import { IMatchAndMemoryContext } from './IMatchAndMemoryContext';
import { MatchAndMemoryContext } from './MatchAndMemoryContext';

export const useMatchAndMemoryContext = (): IMatchAndMemoryContext => {
  return useContext(MatchAndMemoryContext);
};
