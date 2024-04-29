import * as React from 'react';
window.React = React;
import { registerRootComponent } from 'expo';
import { AppLoading } from '@/components/AppLoading';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useFonts } from 'expo-font';
import { Redirect } from 'expo-router';
import { ReactElement } from 'react';
import { useAssets } from 'expo-asset';
import * as SplashScreen from 'expo-splash-screen';
import { imageAssetCacheList } from '@/assets/imageAssetCacheList';
import { fontAssets } from '@/assets/fonts';

// SplashScreen.preventAutoHideAsync();

const App = (): ReactElement => {
    // const [appIsReady, setAppIsReady] = React.useState(false);

    const [fontsLoaded, fontError] = useFonts({
        'AlfaSlabOne400Regular': fontAssets.AlfaSlabOne,
        'BowlbyOneSC400Regular': fontAssets.BowlbyOneSC,
    });

    // Preloads the image assets, does not need to be used directly
    const [imageAssets, error] = useAssets(imageAssetCacheList);

    React.useEffect(() => {
        if (fontError) {
            throw new Error('Error loading fonts: ' + fontError);
        }
    }, [fontError]);

    React.useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    // React.useEffect(() => {
    //     console.log('a');
    //     if (fontsLoaded || fontError) {
    //         console.log('b');
    //         setAppIsReady(true);
    //     }
    // }, [fontsLoaded, fontError]);

    // if (error) {
    //     console.log('c');
    //     console.error('Error loading image assets:', error);
    // }

    // const onLayoutRootView = React.useCallback(async () => {
    //     console.log('d');
    //     if (appIsReady) {
    //         console.log('e');
    //         // This tells the splash screen to hide immediately! If we call this after
    //         // `setAppIsReady`, then we may see a blank screen while the app is
    //         // loading its initial state and rendering its first pixels. So instead,
    //         // we hide the splash screen once we know the root view has already
    //         // performed layout.
    //         await SplashScreen.hideAsync();
    //     }
    // }, [appIsReady]);

    // onLayoutRootView();

    if (!fontsLoaded) {
        return <AppLoading />;
    }
    // console.log('YES');

    // return <View onLayout={onLayoutRootView} ><Redirect href={ScreenName.Start} /></View>;
    return (
        <Redirect href={ScreenName.Start} />
    );
};

export default App;
