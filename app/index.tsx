import * as React from 'react';
window.React = React;
import { AppLoading } from '@/components/AppLoading';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useFonts } from 'expo-font';
import { Redirect } from 'expo-router';
import { ReactElement } from 'react';
import { useAssets } from 'expo-asset';
import * as SplashScreen from 'expo-splash-screen';
import { imageAssetCacheList } from '@/assets/imageAssetCacheList';
import { fontAssets } from '@/assets/fonts';
import { Alert } from 'react-native';

SplashScreen.preventAutoHideAsync();

const App = (): ReactElement => {
    const [appIsReady, setAppIsReady] = React.useState(false);

    const [fontsLoaded, fontError] = useFonts({
        'AlfaSlabOne400Regular': fontAssets.AlfaSlabOne,
        'BowlbyOneSC400Regular': fontAssets.BowlbyOneSC,
    });

    // Preloads the image assets, does not need to be used directly
    const [imageAssets, error] = useAssets(imageAssetCacheList);

    React.useEffect(() => {
        if (fontError) {
            Alert.alert('fonts Loading ERROR');
            throw new Error('Error loading fonts: ' + fontError);
        }
    }, [fontError]);

    React.useEffect(() => {
        if (error) {
            Alert.alert('Assets loading ERROR');
            throw new Error('Error loading assets: ' + error);
        }
    }, [error]);

    React.useEffect(() => {
        if (fontsLoaded) {
            // Alert.alert('fonts Loaded');
            SplashScreen.hideAsync()
            setTimeout(() => {
                SplashScreen.hideAsync();
                
                setTimeout(() => setAppIsReady(true), 3000);
            }, 3000);
        }
    }, [fontsLoaded]);

    if (!appIsReady) {
        // Alert.alert('App is not ready');
        return <AppLoading />;
    }
    
    // Alert.alert('App is ready');

    return (
        <Redirect href={ScreenName.Start} />
    );
};

export default App;
