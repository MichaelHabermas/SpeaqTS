import * as React from 'react';
window.React = React;

import { assets } from '@/assets';
import { AppLoading } from '@/components/AppLoading';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useFonts } from 'expo-font';
import { Redirect, SplashScreen } from 'expo-router';
import { ReactElement, useCallback } from 'react';
import { useAssets } from 'expo-asset';
import { imageAssetCacheList } from '@/assets/imageAssetCacheList';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = (): ReactElement => {
    const [fontsLoaded, fontError] = useFonts({
        AlfaSlabOne_400Regular: require('@/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('@/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });

    // Preloads the image assets, does not need to be used directly
    const [imageAssets, error] = useAssets(imageAssetCacheList);

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    onLayoutRootView();

    if ((!fontsLoaded && !fontError) || error || !assets?.menuAssets?.screenBGOverlay || !imageAssets) {
        return <AppLoading />;
    }

    return <Redirect href={ScreenName.Start} />;
};

export default App;
