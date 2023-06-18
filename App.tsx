import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';

import { assets } from './app/assets';
import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
import { Navigator } from './app/navigation/Navigator';
import { SaveDirectory } from './app/utils/audioLogic/SaveDirectory';
import { useStorage } from './app/utils/audioLogic/useStorage';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = (): JSX.Element => {
    const { createDirectory } = useStorage();

    const [fontsLoaded] = useFonts({
        AlfaSlabOne_400Regular: require('./app/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('./app/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    onLayoutRootView();

    useEffect(() => {
        createDirectory(SaveDirectory.Audio);
    }, []);

    if (!fontsLoaded || !assets?.menuAssets?.screenBGOverlay) {
        // TODO: this is *bad* UX. Make a proper <AppLoading /> component
        return <View />;
    }

    return (
        <NavigationContainer>
            <ProvideAppContext>
                <Navigator />
            </ProvideAppContext>
        </NavigationContainer>
    );
};

export default App;
