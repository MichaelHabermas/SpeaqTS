import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
import { PollyClient, StartSpeechSynthesisTaskCommand, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';
import { CreateBucketCommand, DeleteBucketCommand, S3Client } from '@aws-sdk/client-s3';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
import { ACCESS_KEY_ID, REGION, SECRET_ACCESS_KEY } from '@env';
import { Polly } from 'aws-sdk';
import { Audio } from 'expo-av';
// import ogg from 'ogg';
import React, { useState } from 'react';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
// import fs from 'react-native-fs';
// import { PassThrough } from 'stream';
import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

import { pollyVoiceMap } from './pollyVoiceMap';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';

interface ICreds {
    accessKeyId: string;
    secretAccessKey: string;
}

interface IUsePolly {
    generateAudioFile: (
        text: string,
        language: Language,
        gender: Gender,
        fileName?: string
    ) => Promise<void>
}

export const usePolly = (): IUsePolly => {
    const [bucketName, setBucketName] = useState<string>('speaq-bucket');
    const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
    const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
    const [errorMsg, setErrorMsg] = useState<string>(''); // not needed

    const [theUri, setTheUri] = useState<string>('');
    
    const speaqCredentials: ICreds = {
        accessKeyId: ACCESS_KEY_ID,
        secretAccessKey: SECRET_ACCESS_KEY,
    };
    // console.log('speaqCredentials', speaqCredentials);

    const pollyClient = new PollyClient({
        region: REGION,
        credentials: speaqCredentials,
    });

    // Configure AWS Polly with your credentials
    const polly = new Polly({
        accessKeyId: ACCESS_KEY_ID,
        secretAccessKey: SECRET_ACCESS_KEY,
        region: REGION,
    });

    // const client = new S3Client({
    //     region,
    //     credentials: fromCognitoIdentityPool({
    //         client: new CognitoIdentityClient({ region }),
    //         // Replace IDENTITY_POOL_ID with an appropriate Amazon Cognito Identity Pool ID for, such as 'us-east-1:xxxxxx-xxx-4103-9936-b52exxxxfd6'.
    //         identityPoolId: 'us-east-1:e7c5f02f-59ef-4776-a5b5-82d1efd1643b',
    //     }),
    // });

    // // not needed
    // const createBucket = async (): Promise<void> => {
    //     setSuccessMsg('');
    //     setErrorMsg('');

    //     try {
    //         await client.send(new CreateBucketCommand({ Bucket: bucketName }));
    //         console.log('client', client);
    //         setSuccessMsg(`Bucket "${bucketName}" created.`);
    //         setCreatedBucket(bucketName);
    //     } catch (err) {
    //         console.log('error', err);
    //         setErrorMsg(err);
    //     }
    // };
    // // not needed
    // const deleteBucket = async (): Promise<void> => {
    //     setSuccessMsg('');
    //     setErrorMsg('');

    //     try {
    //         await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
    //         setSuccessMsg(`Bucket "${bucketName}" deleted.`);
    //         setCreatedBucket('');
    //     } catch (e) {
    //         setErrorMsg(e);
    //     }
    // };

    const checkAudioFileExists = (
        language: Language,
        gender: Gender,
        fileName: string
    ): void => {
        // Logic to check if the audio file exists in the assets/audio/gameplay folder
        // Return true if the file exists, false otherwise
        
        console.log('checkAudioFileExists', language, gender, fileName);
    };

    const generateAudioFile = async (
        text: string,
        language: Language,
        gender: Gender,
        fileName?: string
    ): Promise<void> => {
        const pollyParams = {
            OutputFormat: 'ogg_vorbis',
            Text: text,
            // VoiceId: `${language} ${gender}`,
            VoiceId: pollyVoiceMap[language][gender],
        };
      
        await polly.synthesizeSpeech(pollyParams, (err, data) => {
            if (err) {
                console.log('err', err.code);
            } else if (data) {
                console.log('data');
                if (data.AudioStream instanceof Uint8Array) {
                    console.log('data.AudioStream');
                    // create an OGG encoder
                    // const encoder = new ogg.Encoder();
                    // create a write stream for the output file
                    // const outputStream = fs.createWriteStream('output.ogg');
                    // convert AudioStream into a readable stream
                    // const bufferStream = new PassThrough();
                    // bufferStream.end(Buffer.from(data.AudioStream));
                    // pipe the AudioStream into the OGG encoder
                    // bufferStream.pipe(encoder.stream());
                    // pipe the OGG encoder into the output file
                    // encoder.pipe(outputStream);
                } else {
                    console.log('data.AudioStream is not a buffer');
                }
            }
        });

        // const { AudioStream } = await polly.synthesizeSpeech(pollyParams).promise();
        // console.log('AudioStream', AudioStream);
        // const audioBuffer = Buffer.from(AudioStream as Uint8Array);
        // console.log('audioBuffer', audioBuffer);
      
        // Logic to save the audioBuffer as a file in the assets/audio/gameplay folder
    };

    // Create the parameters
    const params = {
        OutputFormat: 'ogg_vorbis',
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
            pollyClient;

            const data = await pollyClient.send(command);
            console.log('data', data);

            if (data.SynthesisTask?.OutputUri) {
                console.log('uri', data.SynthesisTask?.OutputUri);

                setTheUri(data.SynthesisTask.OutputUri);
                await audio
                    .loadAsync({ uri: data.SynthesisTask.OutputUri })
                    .then(() => {
                        audio.playAsync();
                    })
                    .catch((err) => console.log(err));
            }
        } catch (error) {
            console.log('run error', error);
        }
    };

    const playAudio = async (theUriParam: string): Promise<void> => {
        // console.log('playAudio', theUriParam);

        const audio = new Audio.Sound();
        // await audio.loadAsync({ uri: 'https://freetestdata.com/wp-content/uploads/2021/09/Free_Test_Data_100KB_OGG.ogg' }) // works
        await audio
            .loadAsync({ uri: theUriParam })
            .then(() => {
                audio.playAsync();
            })
            .catch((err) => console.log(err));
    };

    return { generateAudioFile };
};
