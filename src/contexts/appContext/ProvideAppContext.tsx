import { useProvideApp } from './useProvideApp';
import { IAppContext } from './IAppContext';
import { PropsWithChildren } from 'react';
import { ReactElement } from 'react';
import { AppContext } from './AppContext';

export const ProvideAppContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: IAppContext = useProvideApp();
  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
};
