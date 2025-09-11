import { useContext } from 'react';
import { IGoFishContext } from './IGoFishContext';
import { GoFishContext } from './GoFishContext';

export const useGoFishContext = (): IGoFishContext => {
  return useContext(GoFishContext);
};
