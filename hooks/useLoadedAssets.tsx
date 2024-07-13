import * as Font from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect, useState } from 'react';

export function useLoadedAssets(): boolean {
  const [isLoadingComplete, setLoadingComplete] = useState<boolean>(false);

  // Load any resources or data that we need prior to rendering the app
  useEffect(() => {
    async function loadResourcesAndDataAsync(): Promise<void> {
      try {
        await Font.loadAsync({
          AlfaSlabOne400Regular: require('../assets/fonts/AlfaSlabOne-Regular.ttf'),
          BowlbyOneSC400Regular: require('../assets/fonts/BowlbyOneSC-Regular.ttf'),
        });
      } catch (e) {
        // We might want to provide this error information to an error reporting service
        console.warn('Asset loading error, useLoadedAssets:', e);
      } finally {
        setLoadingComplete(true);
        await SplashScreen.hideAsync();
      }
    }

    loadResourcesAndDataAsync();
  }, []);

  return isLoadingComplete;
}
