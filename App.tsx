// import { DeleteLexiconCommand, PollyClient } from '@aws-sdk/client-polly';
import AWS from 'aws-sdk';
// import { NavigationContainer } from '@react-navigation/native';
// import Amplify from 'aws-amplify';
import { Audio } from 'expo-av';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { useCallback } from 'react';
import { Text, View } from 'react-native';

import { assets } from './app/assets';
import ButtonMain from './app/components/ButtonMain';
// import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
// import Navigator from './app/navigation/Navigator';

const polly = new AWS.Polly({
    region: process.env.REGION,
    accessKeyId: process.env.ACCESS_KEY_ID,
    secretAccessKey: process.env.SECRET_ACCESS_KEY,
});

const params = {
    Text: 'Hello World!',
    OutputFormat: 'mp3',
    VoiceId: 'Joanna',
    TextType: 'text'
};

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

    const handlePress = async () => {
        console.log('hi');
        await polly.synthesizeSpeech(params, async (err, data) => {
            if (err) {
                console.log(err, err.stack);
            } else if (data) {


                // const response = await polly.synthesizeSpeech(params).promise();
                // const audioData = response.AudioStream;
                // const soundObj = new Audio.Sound();
                // await soundObj.loadAsync({ uri: 'data:audio/mpeg;base64,' + audioData?.toString('base64') });
                // // await soundObj.exportAsync({ format: Audio.RECORDING_OPTION_IOS_OUTPUT_FORMAT_MPEGLAYER3, filePath: 'test.mp3' });
                // await soundObj.playAsync();
                
                console.log('hi', data);
                // if (data.AudioStream instanceof Buffer|Uint8Array|Blob|string|Readable) {
                if (data.AudioStream instanceof Uint8Array) {

                    console.log('hello');
                    const newBlob = new Blob([data.AudioStream as BlobPart], { type: 'audio/mpeg' });
                    const url = URL.createObjectURL(newBlob);

                    const audio = new Audio.Sound();
                    audio.loadAsync({ uri: url }).then(() => {
                        audio.playAsync();
                    });
                } else {
                    console.log('nope');
                }
            }
        });
    };

    return (
        <View>
            <Text>Test</Text>
            <ButtonMain
                title={'TRY ME'}
                onPress={handlePress}
            />
        </View>
    );

    // return (
    //     <NavigationContainer>
    //         <ProvideAppContext>
    //             <Navigator />
    //         </ProvideAppContext>
    //     </NavigationContainer>
    // );
};

export default App;
