import { createContext } from 'react';
import { INavigationContext } from './INavigationContext';

export const NavigationContext = createContext<INavigationContext>({} as INavigationContext);
