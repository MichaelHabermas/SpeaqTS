import { DeleteLexiconCommand, PollyClient } from '@aws-sdk/client-polly';
import { Polly } from 'aws-sdk';
import { NavigationContainer } from '@react-navigation/native';
import Amplify from 'aws-amplify';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { useCallback } from 'react';
import { Text, View } from 'react-native';

import { assets } from './app/assets';
import ButtonMain from './app/components/ButtonMain';
import { AAA, ACCESS_KEY_ID, BBB, CCC, REGION, SECRET_ACCESS_KEY } from './app/config.js';
import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
import Navigator from './app/navigation/Navigator';

console.log(' ^ ^ ^ ^  ', process.env.REGION, process.env.ACCESS_KEY_ID, process.env.SECRET_ACCESS_KEY);

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = (): JSX.Element => {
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

    if (!fontsLoaded || !assets?.menuAssets?.screenBGOverlay) {
        // TODO: this is *bad* UX. Make a proper <AppLoading /> component
        return <View />;
    }

    // console.log(' * * * ', process.env);
    // console.log(' * * * ', process.env.REGION);
    // console.log(' * * * * ', process.env.ACCESS_KEY_ID);
    // console.log(' * * * * * ', process.env.SECRET_ACCESS_KEY);

    return (
        <NavigationContainer>
            <ProvideAppContext>
                <Navigator />
            </ProvideAppContext>
        </NavigationContainer>
    );
};

export default App;
