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
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { pollyVoiceMap } from './pollyVoiceMap';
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
    generateMP3FromText: (text: string, gender: Gender) => Promise<Blob | undefined>;
}

export const usePolly = (): IUsePolly => {
    const { userProfile } = useAppContext();

    const [createdBucket, setCreatedBucket] = useState<string>(''); // not needed
    const [successMsg, setSuccessMsg] = useState<string>(''); // not needed
    const [errorMsg, setErrorMsg] = useState<string>(''); // not needed
    const [theUri, setTheUri] = useState<string>('');

    // Configure AWS Polly with credentials
    const polly = new Polly({
        ...speaqCredentials,
        region: REGION,
    });

    const client = new S3Client({
        region: REGION,
        credentials: fromCognitoIdentityPool({
            client: new CognitoIdentityClient({ region: REGION }),
            identityPoolId: IDENTITY_POOL_ID,
        }),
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

    // experimental, w/ downloadAllAudioFilesFromBucketToDisk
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

    // experimental, w/ readableStreamToArray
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

    const generateMP3FromText = async (text: string, gender: Gender): Promise<Blob | undefined> => {
        if (!userProfile?.languageToLearn) {
            throw new Error('Language To Learn is undefined');
        }

        const pollyParams: Polly.SynthesizeSpeechInput = {
            OutputFormat: 'mp3',
            Text: text,
            VoiceId: pollyVoiceMap[userProfile.languageToLearn][gender],
        };
      
        const data: PromiseResult<Polly.SynthesizeSpeechOutput, AWSError> = await polly.synthesizeSpeech(pollyParams).promise();
        // console.log('data', JSON.stringify(data, null, 4));

        if (data.AudioStream instanceof Uint8Array) {
            const blob = new Blob([data.AudioStream], { type: 'audio/mpeg' });
            console.log('blob', JSON.stringify(blob, null, 4));
            return blob;
            // works up to here
            // const url = URL.createObjectURL(blob);
            // console.log('url', url);
            // setTheUri(url);
        } else {
            console.error('data.AudioStream is not a Uint8Array');
            return undefined;
        }
    };

    return {
        generateMP3FromText,
    };
};
