import { ReactElement } from 'react';
import { ProvideMatchAndMemoryContext } from '@/src/contexts/matchAndMemoryContext/ProvideMatchAndMemoryContext';
import { MatchAndMemory } from '.';

export const MatchAndMemoryWrapper = (): ReactElement => {
  return (
    <ProvideMatchAndMemoryContext>
      <MatchAndMemory />
    </ProvideMatchAndMemoryContext>
  );
};
