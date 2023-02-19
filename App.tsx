// import { DeleteLexiconCommand, PollyClient } from '@aws-sdk/client-polly';
// import { Polly } from 'aws-sdk';
// import { NavigationContainer } from '@react-navigation/native';
// import Amplify from 'aws-amplify';
// import { useFonts } from 'expo-font';
// import * as SplashScreen from 'expo-splash-screen';
// import * as React from 'react';
// import { useCallback } from 'react';
// import { Text, View } from 'react-native';

// import { assets } from './app/assets';
// import ButtonMain from './app/components/ButtonMain';
// import { AAA, ACCESS_KEY_ID, BBB, CCC, REGION, SECRET_ACCESS_KEY } from './app/config.js';
// import { ProvideAppContext } from './app/contexts/appContext/AppContextProvider';
// import Navigator from './app/navigation/Navigator';

// console.log(' ^ ^ ^ ^  ', process.env.REGION, process.env.ACCESS_KEY_ID, process.env.SECRET_ACCESS_KEY);
// const polly = new Polly({
//     region: process.env.REGION,
//     accessKeyId: process.env.ACCESS_KEY_ID,
//     secretAccessKey: process.env.SECRET_ACCESS_KEY,
// });

// const params = {
//     // Text: 'Hello World!',
//     OutputFormat: 'mp3',
//     VoiceId: 'Joanna',
//     // TextType: 'text',
//     TextType: 'ssml',
//     Text: '<speak><prosody rate="85%">Hello World</prosody></speak>'
// };

// // Keep the splash screen visible while we fetch resources
// SplashScreen.preventAutoHideAsync();

// const App = (): JSX.Element => {
//     const [fontsLoaded] = useFonts({
//         AlfaSlabOne_400Regular: require('./app/assets/fonts/AlfaSlabOne-Regular.ttf'),
//         BowlbyOneSC_400Regular: require('./app/assets/fonts/BowlbyOneSC-Regular.ttf'),
//     });

//     const onLayoutRootView = useCallback(async () => {
//         if (fontsLoaded) {
//             await SplashScreen.hideAsync();
//         }
//     }, [fontsLoaded]);

//     onLayoutRootView();

//     if (!fontsLoaded || !assets?.menuAssets?.screenBGOverlay) {
//         // TODO: this is *bad* UX. Make a proper <AppLoading /> component
//         return <View />;
//     }

//     // console.log(' * * * ', process.env.REGION);
//     // console.log(' * * * * ', process.env.ACCESS_KEY_ID);
//     // console.log(' * * * * * ', process.env.SECRET_ACCESS_KEY);
//     // console.log(' - - - - - ', AAA, BBB, CCC, REGION, ACCESS_KEY_ID, SECRET_ACCESS_KEY);

//     // console.log(' ^ ^ ^ ^  ', process.env.REGION, process.env.ACCESS_KEY_ID, process.env.SECRET_ACCESS_KEY);

//     return (
//         <View>
//             <Text>Test</Text>
//             <ButtonMain title={'TRY ME'} onPress={handlePress} />
//         </View>
//     );

//     // return (
//     //     <NavigationContainer>
//     //         <ProvideAppContext>
//     //             <Navigator />
//     //         </ProvideAppContext>
//     //     </NavigationContainer>
//     // );
// };

// export default App;


import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
import { PollyClient, StartSpeechSynthesisTaskCommand } from '@aws-sdk/client-polly';
import {
	  CreateBucketCommand,
	  DeleteBucketCommand,
	  S3Client,
} from '@aws-sdk/client-s3';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
import { Polly } from 'aws-sdk';
import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

// const { pollyClient } = require('./libs/pollyClient.js');
	
const App = () => {
    const [bucketName, setBucketName] = useState<string>('speaq-bucket');
    const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
    const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
    const [errorMsg, setErrorMsg] = useState<string>(''); // not needed

    const [theUri, setTheUri] = useState<string>('');

    // Replace REGION with the appropriate AWS Region, such as 'us-east-1'.
    const region = 'us-east-1';
    const accessKeyId = 'AKIAYRE65TNAHFFOQJRI';
    const secretAccessKey = 'RuVbLG8/FitCoUvm27mXx8eiIurNiwz74Z5C3dzb';
	
    const creds = {
        accessKeyId,
        secretAccessKey,
        // sessionToken: SessionToken,
    };

    const client = new S3Client({
        region,
        credentials: fromCognitoIdentityPool({
            client: new CognitoIdentityClient({ region }),
            // Replace IDENTITY_POOL_ID with an appropriate Amazon Cognito Identity Pool ID for, such as 'us-east-1:xxxxxx-xxx-4103-9936-b52exxxxfd6'.
            identityPoolId: 'us-east-1:e7c5f02f-59ef-4776-a5b5-82d1efd1643b',
        }),
    });

    // not needed
    const createBucket = async (): Promise<void> => {
        setSuccessMsg('');
        setErrorMsg('');

        try {
            await client.send(new CreateBucketCommand({ Bucket: bucketName }));
            console.log('client', client);
            setSuccessMsg(`Bucket "${bucketName}" created.`);
            setCreatedBucket(bucketName);
        } catch (err) {
            console.log('error', err);
            setErrorMsg(err);
        }
    };
    // not needed
    const deleteBucket = async (): Promise<void> => {
        setSuccessMsg('');
        setErrorMsg('');

        try {
            await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
            setSuccessMsg(`Bucket "${bucketName}" deleted.`);
            setCreatedBucket('');
        } catch (e) {
            setErrorMsg(e);
        }
    };

    const pollyClient = new PollyClient({
        region,
        credentials: creds,
    });

    // Create the parameters
    const params = {
        OutputFormat: 'mp3',
        OutputS3BucketName: bucketName,
        Text: 'Hello David, How are you?',
        TextType: 'text',
        VoiceId: 'Joanna',
        SampleRate: '22050',
    };


    const run = async (): Promise<void> => {
        if (!bucketName) {
            return;
        }
    	const command = new StartSpeechSynthesisTaskCommand(params);

        const audio = new Audio.Sound();
        try {
            const data = await pollyClient.send(command);
            if (data.SynthesisTask?.OutputUri) {
                console.log('uri', data);
                setTheUri(data.SynthesisTask.OutputUri);
                await audio.loadAsync({ uri: data.SynthesisTask.OutputUri })
                    .then(() => {
                        audio.playAsync();
                    })
                    .catch((err) => console.log(err));
            }
        } catch (error) {
            console.log('run error', error);
        }
    };

    const handlePress = async (): Promise<void> => {
        run();
    };

    const playAudio = async () => {
        console.log('playAudio', theUri);

        // pollyClient.

        const audio = new Audio.Sound();
        // await audio.loadAsync({ uri: 'https://freetestdata.com/wp-content/uploads/2021/09/Free_Test_Data_100KB_OGG.ogg' }) // works
        await audio.loadAsync({ uri: theUri })
            .then(() => {
                audio.playAsync();
            })
            .catch((err) => console.log(err));
    };

    return (
        <View style={styles.container}>
            <Text style={{ color: 'green' }}>
                {successMsg ? `Success: ${successMsg}` : ''}
            </Text>
            <Text style={{ color: 'red' }}>
                {errorMsg ? `Error: ${errorMsg}` : ''}
            </Text>
            <View>
                <Button title={'Get Audio'} onPress={handlePress}/>
            </View>
            <View>
                <Text> - - - </Text>
                <Button title={'Play Audio'} onPress={playAudio}/>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btn:{
        backgroundColor: '#68a0cf',
    },
});

export default App;