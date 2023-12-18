import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen';
import * as React from 'react';
import { ReactElement, useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { assets } from './app/assets';
import { AppLoading } from './app/components/AppLoading';
import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
import { Navigator } from './app/navigation/Navigator';

window.React = React;

// Keep the splash screen visible while we fetch resources
preventAutoHideAsync();

const App = (): ReactElement => {
    const [fontsLoaded] = useFonts({
        AlfaSlabOne_400Regular: require('./app/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('./app/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded) {
            await hideAsync();
        }
    }, [fontsLoaded]);

    onLayoutRootView();

    if (!fontsLoaded || !assets?.menuAssets?.screenBGOverlay) {
        return <AppLoading />;
    }

    return (
        <NavigationContainer>
            <ProvideAppContext>
                <SafeAreaProvider>
                    <Navigator />
                </SafeAreaProvider>
            </ProvideAppContext>
        </NavigationContainer>
    );
};

export default App;
