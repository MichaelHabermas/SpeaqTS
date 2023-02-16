// import { AWS } from '@expo/aws-sdk';
import { NavigationContainer } from '@react-navigation/native';
// import Amplify from 'aws-amplify';
// import { Audio } from 'expo-av';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { useCallback } from 'react';
import { View } from 'react-native';

import { assets } from './app/assets';
import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
import Navigator from './app/navigation/Navigator';
// import awsconfig from './aws-exports';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

// const awsConfig = {
//     accessKeyId: 'your_access_key',
//     secretAccessKey: 'your_secret_key',
//     region: 'us-west-2',
// };

// AWS.config.update(awsConfig);

// const Polly = new AWS.Polly({
//     signatureVersion: 'v4',
// });

// const synthesizeSpeech = async (text: string) => {
//     const params = {
//         Text: text,
//         OutputFormat: 'mp3',
//         VoiceId: 'Joanna',
//     };

//     try {
//         const { AudioStream } = await Polly.synthesizeSpeech(params).promise();
//         return AudioStream;
//     } catch (error) {
//         console.log(error);
//         return null;
//     }
// };

// const MyComponent = () => {
//     const handleButtonPress = async () => {
//         const text = 'Hello world';
//         const audioStream = await synthesizeSpeech(text);
//         if (audioStream) {
//             const audioUrl = URL.createObjectURL(audioStream);
//             const soundObject = new Audio.Sound();
//             await soundObject.loadAsync({ uri: audioUrl });
//             await soundObject.playAsync();
//         }
//     };

//     return <Button title='Synthesize Speech' onPress={handleButtonPress} />;
// };

const App = (): JSX.Element => {
    const [fontsLoaded] = useFonts({
        AlfaSlabOne_400Regular: require('./app/assets/fonts/AlfaSlabOne-Regular.ttf'),
        BowlbyOneSC_400Regular: require('./app/assets/fonts/BowlbyOneSC-Regular.ttf'),
    });
    // Amplify.configure(awsconfig);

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

    return (
        <NavigationContainer>
            <ProvideAppContext>
                <Navigator />
            </ProvideAppContext>
        </NavigationContainer>
    );
};

export default App;
