import { ReactElement } from 'react';
import { ProvideMatchAndMemoryContext } from '@/contexts/matchAndMemoryContext/MatchAndMemoryContextProvider';
import { MatchAndMemory } from '.';

export const MatchAndMemoryWrapper = (): ReactElement => {
  return <ProvideMatchAndMemoryContext>{<MatchAndMemory />}</ProvideMatchAndMemoryContext>;
};
