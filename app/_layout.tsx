import { AppLoading } from '@/src/components/AppLoading';
import { ProvideNavigationContext } from '@/src/contexts/navigationContext/ProvideNavigationContext';
import { useLoadedAssets } from '@/src/hooks/useLoadedAssets';
import { SplashScreen, Stack } from 'expo-router';
import * as React from 'react';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/src/contexts/appContext/ProvideAppContext';
import { ProvideAudioContext } from '@/src/contexts/audioContext/ProvideAudioContext';
import { Logger } from '@/src/utils/logger';

SplashScreen.preventAutoHideAsync().catch((error) => Logger.error('SplashScreen error', error));

export default function Layout(): ReactElement {
  const isLoadingComplete = useLoadedAssets();

  if (!isLoadingComplete) {
    return <AppLoading />;
  }

  return (
    <ProvideAppContext>
      <ProvideNavigationContext>
        <ProvideAudioContext>
          <Stack screenOptions={{ headerShown: false }} />
        </ProvideAudioContext>
      </ProvideNavigationContext>
    </ProvideAppContext>
  );
}
