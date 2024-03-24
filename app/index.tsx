import * as React from 'react';
window.React = React;

import { assets } from '@/assets';
import { AppLoading } from '@/components/AppLoading';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useFonts } from 'expo-font';
import { Redirect, SplashScreen } from 'expo-router';
import { ReactElement, useCallback } from 'react';
import { WINDOW_WIDTH } from '@/utils/constants';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = (): ReactElement => {
    const [fontsLoaded, fontError] = useFonts({
        AlfaSlabOne_400Regular: require('@/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('@/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });

    // TODO: preload assets with Assets.useAssets() ? 

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    onLayoutRootView();

    if ((!fontsLoaded && !fontError) || !assets?.menuAssets?.screenBGOverlay) {
        return <AppLoading />;
    }

    console.log('WINDOW_WIDTH', WINDOW_WIDTH);

    return <Redirect href={ScreenName.Start} />;
};

export default App;
