import { PropsWithChildren } from 'react';
import { ReactElement } from 'react';
import { INavigationContext } from './INavigationContext';
import { useProvideNavigation } from './useProvideNavigation';
import { NavigationContext } from './NavigationContext';

export const ProvideNavigationContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: INavigationContext = useProvideNavigation();
  return <NavigationContext.Provider value={contextValue}>{children}</NavigationContext.Provider>;
};
