import { INavigationContext } from './INavigationContext';
import { NavigationContext } from './NavigationContext';
import { useContext } from 'react';

export const useNavigationContext = (): INavigationContext => {
  return useContext(NavigationContext);
};
