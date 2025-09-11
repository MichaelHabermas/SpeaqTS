import { useContext } from 'react';
import { IAppContext } from './IAppContext';
import { AppContext } from './AppContext';

export const useAppContext = (): IAppContext => {
  return useContext(AppContext);
};
