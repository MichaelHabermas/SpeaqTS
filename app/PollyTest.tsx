// import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
// import { PollyClient, StartSpeechSynthesisTaskCommand, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';
// import { CreateBucketCommand, DeleteBucketCommand, S3Client } from '@aws-sdk/client-s3';
// import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
// import { Polly } from 'aws-sdk';
// import { Audio } from 'expo-av';
// import React, { useEffect, useState } from 'react';
// import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
// import 'react-native-url-polyfill/auto';
// import 'react-native-get-random-values';
// import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

// const App = () => {
//     const [bucketName, setBucketName] = useState<string>('speaq-bucket');
//     const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
//     const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
//     const [errorMsg, setErrorMsg] = useState<string>(''); // not needed

//     const [theUri, setTheUri] = useState<string>('');

//     const region = '';
//     const accessKeyId = '';
//     const secretAccessKey = '';

//     const creds = {
//         accessKeyId,
//         secretAccessKey,
//         // sessionToken: SessionToken,
//     };

//     const client = new S3Client({
//         region,
//         credentials: fromCognitoIdentityPool({
//             client: new CognitoIdentityClient({ region }),
//             // Replace IDENTITY_POOL_ID with an appropriate Amazon Cognito Identity Pool ID for, such as 'us-east-1:xxxxxx-xxx-4103-9936-b52exxxxfd6'.
//             identityPoolId: 'us-east-1:e7c5f02f-59ef-4776-a5b5-82d1efd1643b',
//         }),
//     });

//     // not needed
//     const createBucket = async (): Promise<void> => {
//         setSuccessMsg('');
//         setErrorMsg('');

//         try {
//             await client.send(new CreateBucketCommand({ Bucket: bucketName }));
//             console.log('client', client);
//             setSuccessMsg(`Bucket "${bucketName}" created.`);
//             setCreatedBucket(bucketName);
//         } catch (err) {
//             console.log('error', err);
//             setErrorMsg(err);
//         }
//     };
//     // not needed
//     const deleteBucket = async (): Promise<void> => {
//         setSuccessMsg('');
//         setErrorMsg('');

//         try {
//             await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
//             setSuccessMsg(`Bucket "${bucketName}" deleted.`);
//             setCreatedBucket('');
//         } catch (e) {
//             setErrorMsg(e);
//         }
//     };

//     const pollyClient = new PollyClient({
//         region,
//         credentials: creds,
//     });

//     // Create the parameters
//     const params = {
//         OutputFormat: 'mp3',
//         OutputS3BucketName: bucketName,
//         Text: 'Hello David, How are you?',
//         TextType: 'text',
//         VoiceId: 'Joanna',
//         SampleRate: '22050',
//     };

//     const run = async (): Promise<void> => {
//         if (!bucketName) {
//             return;
//         }
//         const command = new StartSpeechSynthesisTaskCommand(params);

//         const audio = new Audio.Sound();
//         try {
//             pollyClient;

//             const data = await pollyClient.send(command);
//             console.log('data', data);

//             if (data.SynthesisTask?.OutputUri) {
//                 console.log('uri', data.SynthesisTask?.OutputUri);

//                 setTheUri(data.SynthesisTask.OutputUri);
//                 await audio
//                     .loadAsync({ uri: data.SynthesisTask.OutputUri })
//                     .then(() => {
//                         audio.playAsync();
//                     })
//                     .catch((err) => console.log(err));
//             }
//         } catch (error) {
//             console.log('run error', error);
//         }
//     };

//     const handlePress = (): void => {
//         run();
//     };

//     const playAudio = async (): Promise<void> => {
//         console.log('playAudio', theUri);

//         const audio = new Audio.Sound();
//         // await audio.loadAsync({ uri: 'https://freetestdata.com/wp-content/uploads/2021/09/Free_Test_Data_100KB_OGG.ogg' }) // works
//         await audio
//             .loadAsync({ uri: theUri })
//             .then(() => {
//                 audio.playAsync();
//             })
//             .catch((err) => console.log(err));
//     };

//     return (
//         <View style={styles.container}>
//             <Text style={{ color: 'green' }}>{successMsg ? `Success: ${successMsg}` : ''}</Text>
//             <Text style={{ color: 'red' }}>{errorMsg ? `Error: ${errorMsg}` : ''}</Text>
//             <View>
//                 <Button title={'Get Audio'} onPress={handlePress} />
//             </View>
//             <View>
//                 <Text>{' - - - '}</Text>
//                 <Button title={'Play Audio'} onPress={playAudio} />
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         alignItems: 'center',
//         flex: 1,
//         justifyContent: 'center',
//     },
// });

// export default App;
