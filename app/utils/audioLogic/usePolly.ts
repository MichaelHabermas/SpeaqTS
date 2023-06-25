/* eslint-disable @typescript-eslint/no-unused-vars */
import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
import { CreateBucketCommand, DeleteBucketCommand, GetObjectCommand, ListObjectsCommand, S3Client } from '@aws-sdk/client-s3';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
/* eslint-disable-next-line import/no-unresolved */
import { ACCESS_KEY_ID, IDENTITY_POOL_ID, REGION, SECRET_ACCESS_KEY } from '@env';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { AWSError, Polly } from 'aws-sdk';
import { PromiseResult } from 'aws-sdk/lib/request';
import * as FileSystem from 'expo-file-system';
import { useState } from 'react'
; import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { pollyVoiceMap } from './pollyVoiceMap';
import { useStorage } from './useStorage';
import { useFirebase } from '../../firebase/useFirebase';
import { Gender } from '../../ts/enums/Gender';

interface IAwsCredentials {
    accessKeyId: string;
    secretAccessKey: string;
}

const speaqCredentials: IAwsCredentials = {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
};
    
interface IUsePolly {
    generateMP3FromText: (text: string, gender: Gender) => Promise<string | undefined>;
} 

export const usePolly = (): IUsePolly => {
    const { userProfile } = useAppContext();
    const { saveMP3ToLocalStorage, constructAudioFileUri, checkForAudioFile } = useStorage();
    const { uploadAudioFile } = useFirebase();

    const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
    const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
    const [errorMsg, setErrorMsg] = useState<string>(''); // not needed
    const [theUri, setTheUri] = useState<string>(''); // not needed

    // used for buckets
    const client = new S3Client({
        region: REGION,
        credentials: fromCognitoIdentityPool({
            client: new CognitoIdentityClient({ region: REGION }),
            identityPoolId: IDENTITY_POOL_ID,
        }),
    });
    // Configure AWS Polly with credentials
    const polly = new Polly({
        ...speaqCredentials,
        region: REGION,
    });

    const createBucket = async (bucketName: string): Promise<void> => {
        setSuccessMsg('');
        setErrorMsg('');

        try {
            await client.send(new CreateBucketCommand({ Bucket: bucketName }));
            console.log('client', client);
            setSuccessMsg(`Bucket "${bucketName}" created.`);
            setCreatedBucket(bucketName);
        } catch (err) {
            console.log('error', err);
            setErrorMsg(err as string);
        }
    };

    const deleteBucket = async (bucketName: string): Promise<void> => {
        setSuccessMsg('');
        setErrorMsg('');
        try {
            await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
            setSuccessMsg(`Bucket "${bucketName}" deleted.`);
            setCreatedBucket('');
        } catch (e) {
            setErrorMsg(e as string);
        }
    };

    // experimental, untested, w/ downloadAllAudioFilesFromBucketToDisk
    const readableStreamToArray = (stream: ReadableStream): Promise<Uint8Array[]> => {
        const reader = stream.getReader();
        const chunks: Uint8Array[] = [];

        let shouldContinue = true;
        while (shouldContinue) {
            reader.read().then(({ done, value }) => {
                if (done) {
                    shouldContinue = false;
                } else if (value) {
                    chunks.push(value);
                }
            });
        }
        return Promise.all(chunks);
    };

    // experimental, untested, used w/ readableStreamToArray
    const downloadAllAudioFilesFromBucketToDisk = async (bucketName: string): Promise<void> => {
        setSuccessMsg('');
        setErrorMsg('');

        try {
            const listObjectsCommand = await client.send(new ListObjectsCommand({ Bucket: bucketName }));
            const objects = listObjectsCommand.Contents;
            if (objects) {
                objects.forEach(async (object) => {
                    const getObjectCommand = await client.send(new GetObjectCommand({ Bucket: bucketName, Key: object.Key }));
                    const buffer = await readableStreamToArray(getObjectCommand.Body as ReadableStream);
                    const blob = new Blob(buffer, { type: 'audio/mpeg' });
                    const url = URL.createObjectURL(blob);
                    setTheUri(url);
                });
            }
        } catch (e) {
            setErrorMsg(e as string);
        }
    };


    const generateMP3FromText = async (text: string, gender: Gender): Promise<string | undefined> => {
        if (!userProfile?.languageToLearn) {
            throw new Error('Language To Learn is undefined');
        }

        const pollyParams: Polly.SynthesizeSpeechInput = {
            OutputFormat: 'mp3',
            Text: text,
            VoiceId: pollyVoiceMap[userProfile.languageToLearn][gender],

            // optional params
            Engine: 'neural',
            LanguageCode: undefined,
            LexiconNames: undefined,
            SampleRate: undefined,
            SpeechMarkTypes: undefined,
            TextType: undefined,
        };
      
        const data: PromiseResult<Polly.SynthesizeSpeechOutput, AWSError> = await polly.synthesizeSpeech(pollyParams).promise();

        if (data.AudioStream instanceof Uint8Array) {
            const base64 = data.AudioStream.toString('base64'); // this works
            
            const fileUri = constructAudioFileUri(text);
            await FileSystem.writeAsStringAsync(fileUri, base64, {
                encoding: FileSystem.EncodingType.Base64,
            });
            uploadAudioFile(fileUri, base64);
            return fileUri;
        } else {
            console.error('data.AudioStream is not a Uint8Array');
            return undefined;
        }
    };

    return {
        generateMP3FromText,
    };
};


//     // Create the parameters
//     const params = { // StartSpeechSynthesisTaskCommandInput
//         OutputFormat: 'ogg_vorbis',
//         OutputS3BucketName: bucketName,
//         Text: 'Hello David, How are you?',
//         TextType: 'text',
//         VoiceId: 'Joanna',
//         SampleRate: '22050',
//     };
