import { ScreenName } from '@/src/ts/enums/ScreenName';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { INavigationContext } from './INavigationContext';

export const useProvideNavigation = (): INavigationContext => {
  const router = useRouter();

  const [currentScreen, setCurrentScreen] = useState<ScreenName>(ScreenName.Start);
  const [navigationHistory, setNavigationHistory] = useState<ScreenName[]>([ScreenName.Start]);

  const handleNavigate = (newScreen: ScreenName): void => {
    if (newScreen !== currentScreen) {
      setCurrentScreen(newScreen);
      setNavigationHistory((prev) => [...prev, newScreen]);
      const routePath = `/${newScreen}`;
      router.push(routePath);
    }
  };

  const goBack = (): void => {
    if (navigationHistory.length > 1) {
      const previousScreen = navigationHistory[navigationHistory.length - 2];
      setCurrentScreen(previousScreen);
      setNavigationHistory((prev) => prev.slice(0, -1));
      router.back();
    }
  };

  const dismissTo = (screen: ScreenName): void => {
    setCurrentScreen(screen);
    setNavigationHistory((prev) => prev.slice(0, -1));
    router.dismissTo(screen);
  };

  return { currentScreen, handleNavigate, goBack, dismissTo };
};
