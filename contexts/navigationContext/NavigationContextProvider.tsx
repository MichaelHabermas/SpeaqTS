import { ScreenName } from '@/ts/enums/ScreenName';
import { Logger } from '@/utils/logger';
import { useRouter } from 'expo-router';

import { createContext, ReactElement, ReactNode, useContext, useState } from 'react';

interface INavigationContext {
  currentScreen: ScreenName;
  handleNavigate: (newScreen: ScreenName) => void;
}

const NavigationContext = createContext<INavigationContext>({} as INavigationContext);

const useProvideNavigation = (): INavigationContext => {
  const router = useRouter();

  const [currentScreen, setCurrentScreen] = useState<ScreenName>(ScreenName.Start);

  const handleNavigate = (newScreen: ScreenName): void => {
    Logger.info('Navigating to screen', { newScreen });
    setCurrentScreen(newScreen);

    // Use proper Expo Router navigation with forward slash
    const routePath = `/${newScreen}`;
    router.push(routePath);
  };

  return { currentScreen, handleNavigate };
};

export function useNavigationContext(): INavigationContext {
  return useContext(NavigationContext);
}

export function ProvideNavigationContext({ children }: { children: ReactNode }): ReactElement {
  const contextValue: INavigationContext = useProvideNavigation();
  return <NavigationContext.Provider value={contextValue}>{children}</NavigationContext.Provider>;
}
