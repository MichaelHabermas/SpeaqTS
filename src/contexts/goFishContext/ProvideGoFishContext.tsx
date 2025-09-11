import { PropsWithChildren, ReactElement } from 'react';
import { useProvideGoFish } from './useProvideGoFish';
import { IGoFishContext } from './IGoFishContext';
import { GoFishContext } from './GoFishContext';

export const ProvideGoFishContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: IGoFishContext = useProvideGoFish();
  return <GoFishContext.Provider value={contextValue}>{children}</GoFishContext.Provider>;
};
