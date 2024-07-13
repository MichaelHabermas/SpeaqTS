import { AppLoading } from '@/components/AppLoading';
import { useLoadedAssets } from '@/hooks/useLoadedAssets';
import { SplashScreen, Stack } from 'expo-router';
import * as React from 'react';
import { ReactElement, useEffect } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';

SplashScreen.preventAutoHideAsync().catch((error) => console.error('SplashScreen:', error));

export default function Layout(): ReactElement {
  const isLoadingComplete = useLoadedAssets();

  if (!isLoadingComplete) {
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
