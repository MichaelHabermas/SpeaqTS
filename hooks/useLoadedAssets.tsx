import { AlfaSlabOne_400Regular } from '@expo-google-fonts/alfa-slab-one';
import { BowlbyOneSC_400Regular } from '@expo-google-fonts/bowlby-one-sc';
import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect, useState } from 'react';

export function useLoadedAssets(): boolean {
  const [isLoadingComplete, setLoadingComplete] = useState<boolean>(false);

  const [loaded, error] = useFonts({
    AlfaSlabOne_400Regular,
    BowlbyOneSC_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
      setLoadingComplete(true);
    }
  }, [loaded, error]);

  return isLoadingComplete;
}
