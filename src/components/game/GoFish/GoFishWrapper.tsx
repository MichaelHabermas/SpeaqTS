import { ReactElement } from 'react';
import { GoFish } from '.';
import { ProvideGoFishContext } from '@/src/contexts/goFishContext/GoFishContextProvider';

export const GoFishWrapper = (): ReactElement => {
  return (
    <ProvideGoFishContext>
      <GoFish />
    </ProvideGoFishContext>
  );
};
