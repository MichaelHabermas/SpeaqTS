import * as React from 'react';
window.React = React;

import { assets } from '@/assets';
import { AppLoading } from '@/components/AppLoading';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useFonts } from 'expo-font';
import { Redirect } from 'expo-router';
import { ReactElement } from 'react';
import { useAssets } from 'expo-asset';
import { imageAssetCacheList } from '@/assets/imageAssetCacheList';

const App = (): ReactElement => {
    const [fontsLoaded, fontError] = useFonts({
        AlfaSlabOne_400Regular: require('@/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('@/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });

    // Preloads the image assets, does not need to be used directly
    const [imageAssets, error] = useAssets(imageAssetCacheList);

    if (error) {
        console.error('Error loading image assets:', error);
    }
    if (fontError) {
        console.error('Error loading fonts:', fontError);
    }

    if (!fontsLoaded) {
        return <AppLoading />;
    }

    return <Redirect href={ScreenName.Start} />;
};

export default App;
