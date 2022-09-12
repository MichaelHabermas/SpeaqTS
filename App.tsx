import Navigator from './app/navigation/Navigator';
import { NavigationContainer } from '@react-navigation/native';
import { AppContextProvider } from "./app/contexts/appContext/AppContextProvider";
import * as SplashScreen from 'expo-splash-screen';
import { useCallback } from "react";
import { View} from "react-native";
import { AlfaSlabOne_400Regular, useFonts } from "@expo-google-fonts/alfa-slab-one";
import { BowlbyOneSC_400Regular } from "@expo-google-fonts/bowlby-one-sc";
import { assets } from './app/assets'

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = () => {
    const [fontsLoaded] = useFonts({
        AlfaSlabOne_400Regular,
        BowlbyOneSC_400Regular,
    });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    onLayoutRootView();

    if (!fontsLoaded && !assets?.menuAssets?.screenBGOverlay) {
        // TODO: this is *bad* UX. Make a proper <AppLoading /> component
        return <View />;
    }

    return (
        <NavigationContainer>
            <AppContextProvider>
                <Navigator />
            </AppContextProvider>
        </NavigationContainer>
    );
};

export default App;
