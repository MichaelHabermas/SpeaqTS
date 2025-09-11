import { PropsWithChildren, ReactElement } from 'react';
import { useProvideMatchAndMemory } from './useProvideMatchAndMemory';
import { IMatchAndMemoryContext } from './IMatchAndMemoryContext';
import { MatchAndMemoryContext } from './MatchAndMemoryContext';

export const ProvideMatchAndMemoryContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: IMatchAndMemoryContext = useProvideMatchAndMemory();
  return <MatchAndMemoryContext.Provider value={contextValue}>{children}</MatchAndMemoryContext.Provider>;
};
