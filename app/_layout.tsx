import { AppLoading } from '@/components/AppLoading';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import * as React from 'react';
import { ReactElement, useEffect } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';

SplashScreen.preventAutoHideAsync();

export default function Layout(): ReactElement {
  const [loaded, error] = useFonts({
    AlfaSlabOne400Regular: require('../assets/fonts/AlfaSlabOne-Regular.ttf'),
    BowlbyOneSC400Regular: require('../assets/fonts/BowlbyOneSC-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return <AppLoading />;
  }
  return (
    <ProvideAppContext>
      <ProvideAudioContext>
        <Stack screenOptions={{ headerShown: false }} />
      </ProvideAudioContext>
    </ProvideAppContext>
  );
}
