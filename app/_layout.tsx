import { AppLoading } from '@/components/AppLoading';
import { ProvideNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { useLoadedAssets } from '@/hooks/useLoadedAssets';
import { SplashScreen, Stack } from 'expo-router';
import * as React from 'react';
import { ReactElement } from 'react';
import { ProvideAppContext } from '@/contexts/appContext/AppContextProvider';
import { ProvideAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { Logger } from '@/utils/logger';

SplashScreen.preventAutoHideAsync().catch((error) => Logger.error('SplashScreen error', error));

export default function Layout(): ReactElement {
  const isLoadingComplete = useLoadedAssets();

  if (!isLoadingComplete) {
    return <AppLoading />;
  }

  return (
    <ProvideAppContext>
      <ProvideAudioContext>
        <ProvideNavigationContext>
          <Stack screenOptions={{ headerShown: false }} />
        </ProvideNavigationContext>
      </ProvideAudioContext>
    </ProvideAppContext>
  );
}
