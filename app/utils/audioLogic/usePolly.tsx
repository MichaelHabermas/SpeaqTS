// /* eslint-disable dot-notation */
// import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
// import { PollyClient, StartSpeechSynthesisTaskCommand, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';
// import { CreateBucketCommand, DeleteBucketCommand, S3Client } from '@aws-sdk/client-s3';
// import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
// import { ACCESS_KEY_ID, REGION, SECRET_ACCESS_KEY } from '@env';
// import { Polly } from 'aws-sdk';
// import { decode as atob, encode as btoa } from 'base-64';
// import { Asset } from 'expo-asset'; // do I need? uninstall
// import { Audio } from 'expo-av';
// import * as FileSystemFile from 'expo-file-system';
// import * as MediaLibrary from 'expo-media-library';
// import * as Permissions from 'expo-permissions';
// import React, { useState } from 'react';
// import 'react-native-url-polyfill/auto';
// import 'react-native-get-random-values';
// // import { PassThrough } from 'stream';
// // import * as fs from 'react-native-fs';
// import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

// import { PollyVoice } from './PollyVoice';
// import { pollyVoiceMap } from './pollyVoiceMap';
// import { Gender } from '../../ts/enums/Gender';
// import { Language } from '../../ts/enums/Language';

// interface ICreds {
//     accessKeyId: string;
//     secretAccessKey: string;
// }

// interface IUsePolly {
//     generateAudioFile: (
//         text: string,
//         language: Language,
//         gender: Gender,
//         fileName?: string
//     ) => Promise<void>,
//     readTextFile: () => Promise<void>,
// }

// export const usePolly = (): IUsePolly => {
//     const [bucketName, setBucketName] = useState<string>('speaq-bucket');
//     const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
//     const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
//     const [errorMsg, setErrorMsg] = useState<string>(''); // not needed

//     const [theUri, setTheUri] = useState<string>('');
    
//     const speaqCredentials: ICreds = {
//         accessKeyId: ACCESS_KEY_ID,
//         secretAccessKey: SECRET_ACCESS_KEY,
//     };
//     // console.log('speaqCredentials', speaqCredentials);

//     const pollyClient = new PollyClient({
//         region: REGION,
//         credentials: speaqCredentials,
//     });

//     // Configure AWS Polly with your credentials
//     const polly = new Polly({
//         accessKeyId: ACCESS_KEY_ID,
//         secretAccessKey: SECRET_ACCESS_KEY,
//         region: REGION,
//     });

//     // const client = new S3Client({
//     //     region,
//     //     credentials: fromCognitoIdentityPool({
//     //         client: new CognitoIdentityClient({ region }),
//     //         // Replace IDENTITY_POOL_ID with an appropriate Amazon Cognito Identity Pool ID for, such as 'us-east-1:xxxxxx-xxx-4103-9936-b52exxxxfd6'.
//     //         identityPoolId: 'us-east-1:e7c5f02f-59ef-4776-a5b5-82d1efd1643b',
//     //     }),
//     // });

//     // // not needed
//     // const createBucket = async (): Promise<void> => {
//     //     setSuccessMsg('');
//     //     setErrorMsg('');

//     //     try {
//     //         await client.send(new CreateBucketCommand({ Bucket: bucketName }));
//     //         console.log('client', client);
//     //         setSuccessMsg(`Bucket "${bucketName}" created.`);
//     //         setCreatedBucket(bucketName);
//     //     } catch (err) {
//     //         console.log('error', err);
//     //         setErrorMsg(err);
//     //     }
//     // };
//     // // not needed
//     // const deleteBucket = async (): Promise<void> => {
//     //     setSuccessMsg('');
//     //     setErrorMsg('');

//     //     try {
//     //         await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
//     //         setSuccessMsg(`Bucket "${bucketName}" deleted.`);
//     //         setCreatedBucket('');
//     //     } catch (e) {
//     //         setErrorMsg(e);
//     //     }
//     // };

//     const checkAudioFileExists = (
//         language: Language,
//         gender: Gender,
//         fileName: string
//     ): void => {
//         // Logic to check if the audio file exists in the assets/audio/gameplay folder
//         // Return true if the file exists, false otherwise
        
//         console.log('checkAudioFileExists', language, gender, fileName);
//     };

//     // useEffect(() => {
//     //     const audioData = getAudioData(); // Replace this with your actual audio data retrieval logic
//     //     const filePath = `${RNFS.DocumentDirectoryPath}/audioFile.ogg`; // Replace with your desired file path
      
//     //     convertToOgg(audioData, filePath);
//     // }, []);

//     const convertAudioToOgg = async (audioStream: string): Promise<string> => {
//         // const fileUri = `C:/Users/haber/source/repos/SpeaqTS/app/assets/audio/gameplay/test.ogg`; // replace with filename
//         const fileUri = FileSystem.documentDirectory + `test-tom.ogg`; // replace with filename
//         console.log('1', fileUri);

//         // try {
//         // const fileUri = `${FileSystem.cacheDirectory}audio.ogg`;
//         const tommy = await FileSystem.writeAsStringAsync(fileUri, audioStream, {
//             encoding: FileSystem.EncodingType.Base64,
//         });
//         console.log('2', tommy);
//         return fileUri;
//         // }
//     };
    
//     const fileUri = FileSystem.documentDirectory + 'example.txt';

//     const arrayToBase64 = (array: number[]): string => {
//         let binar = '';
//         let data = new Uint8Array(array);

//         for (let i = 0; i < data.byteLength; i++) {
//             binar += String.fromCharCode(data[i]);
//         }

//         return btoa(binar);
//     };

//     const writeTextFile = (audioStream: Uint8Array | Buffer) => {
//         const content = 'Hello, world!';

//         // const path = fs.DocumentDirectoryPath + '/tomtom.txt';
//         // console.log('path', path);
        

//         try {
//             // await FileSystem.writeAsStringAsync(fileUri, theThing, { 
//             //     encoding: FileSystem.EncodingType.Base64,
//             // });
//             console.log('File saved successfully.');
//         } catch (error) {
//             console.error('Error writing file:', error);
//         }
//     };
    
//     const readTextFile = async (): Promise<void> => {
//         try {
//             const fileContent = await FileSystem.readAsStringAsync(fileUri);
//             console.log('File content:', fileContent);
//             // Do something with the file content
//         } catch (error) {
//             console.error('Error reading file:', error);
//         }
//     };

//     const convertToWav = async (inputFileUri, outputFileUri) => {
//         try {
//             const { sound } = await Audio.Sound.createAsync(
//                 { uri: inputFileUri },
//                 { shouldPlay: false }
//             );

//             await sound.setStatusAsync({
//                 positionMillis: 0,
//                 progressUpdateIntervalMillis: 100,
//             });

//             // await sound.exportAsync({
//             // await sound. save(outputFileUri, Audio.SAVE_FORMAT.WAV);
//         } catch (error) {
//             console.log('Error converting to WAV:', error);
//         }
//     };

//     const generateAudioFile = async (
//         text: string,
//         language: Language,
//         gender: Gender,
//         fileName?: string
//     ): Promise<void> => {
//         const pollyParams: Polly.SynthesizeSpeechInput = {
//             OutputFormat: 'mp3',
//             // Text: text,
//             Text: 'Hello David, How are you?',
//             VoiceId: PollyVoice.Joanna,
//             // VoiceId: pollyVoiceMap[language][gender],
//         };
      
//         let data = await polly.synthesizeSpeech(pollyParams).promise();

//         // console.log('data', data);

//         if (data.AudioStream instanceof Uint8Array) {
//             // console.log('data.AudioStream');
            
//             const mp3File = FileSystem.documentDirectory + 'tomtom.mp3';
//             const wavFile = FileSystem.documentDirectory + 'tomtom.wav';

//             // console.log('data.AudioStream', data.AudioStream.toString());

//             await FileSystem.writeAsStringAsync(mp3File, data.AudioStream.toString(), {
//                 encoding: FileSystem.EncodingType.Base64,
//             });

//             console.log('File saved successfully.');

//             await Audio.Sound.createAsync(
//                 { uri: mp3File },
//                 { shouldPlay: false }
//             );

//             convertToWav(mp3File, wavFile);

//             const { sound, status } = await Audio.Sound.createAsync(
//                 { uri: wavFile },
//                 { shouldPlay: true }
//             );

//             if (status.isLoaded) {
//                 await sound.playAsync();
//             }
//         }
//     };

//     const file = new File(audioData, `${fileName}.mp3`);
//     file.save();

//     const convertTextToSpeech = async (text: string) => {
//         const pollyParams: Polly.SynthesizeSpeechInput = {
//             OutputFormat: 'mp3',
//             // Text: text,
//             Text: 'Hello David, How are you?',
//             VoiceId: PollyVoice.Joanna,
//             // VoiceId: pollyVoiceMap[language][gender],
//         };
      
//         return polly.synthesizeSpeech(pollyParams).promise();
//     };
      

//     // Create the parameters
//     const params = { // StartSpeechSynthesisTaskCommandInput
//         OutputFormat: 'ogg_vorbis',
//         OutputS3BucketName: bucketName,
//         Text: 'Hello David, How are you?',
//         TextType: 'text',
//         VoiceId: 'Joanna',
//         SampleRate: '22050',
//     };

//     // const run = async (): Promise<void> => {
//     //     if (!bucketName) {
//     //         return;
//     //     }
//     //     const command = new StartSpeechSynthesisTaskCommand(params);

//     //     const audio = new Audio.Sound();
//     //     try {
//     //         pollyClient;

//     //         const data = await pollyClient.send(command);
//     //         console.log('data', data);

//     //         if (data.SynthesisTask?.OutputUri) {
//     //             console.log('uri', data.SynthesisTask?.OutputUri);

//     //             setTheUri(data.SynthesisTask.OutputUri);
//     //             await audio
//     //                 .loadAsync({ uri: data.SynthesisTask.OutputUri })
//     //                 .then(() => {
//     //                     audio.playAsync();
//     //                 })
//     //                 .catch((err) => console.log(err));
//     //         }
//     //     } catch (error) {
//     //         console.log('run error', error);
//     //     }
//     // };

//     const playAudio = async (theUriParam: string): Promise<void> => {
//         // console.log('playAudio', theUriParam);

//         const audio = new Audio.Sound();
//         // await audio.loadAsync({ uri: 'https://freetestdata.com/wp-content/uploads/2021/09/Free_Test_Data_100KB_OGG.ogg' }) // works
//         await audio
//             .loadAsync({ uri: theUriParam })
//             .then(() => {
//                 audio.playAsync();
//             })
//             .catch((err) => console.log(err));
//     };

//     return { generateAudioFile, readTextFile };
// };
