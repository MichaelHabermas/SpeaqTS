// import { CognitoIdentityClient } from '@aws-sdk/client-cognito-identity';
// import { Polly } from '@aws-sdk/client-polly';
// import { CreateBucketCommand, DeleteBucketCommand, S3Client } from '@aws-sdk/client-s3';
// import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
// eslint-disable-next-line import/no-unresolved
import { BACKUP_POLLY_POST_URL } from '@env';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
// import { AWSError } from 'aws-sdk';
// import { PromiseResult } from 'aws-sdk/lib/request';
import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { PollyVoice } from './PollyVoice';
import { pollyVoiceMap } from './pollyVoiceMap';
import { useStorage } from './useStorage';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
// import { EncodingType } from '../EncodingType';

// interface IAwsCredentials {
//     accessKeyId: string;
//     secretAccessKey: string;
// }

// const speaqCredentials: IAwsCredentials = {
//     accessKeyId: ACCESS_KEY_ID,
//     secretAccessKey: SECRET_ACCESS_KEY,
// };

interface IUsePolly {
    generateMP3FromText: (text: string, voiceId: PollyVoice | null) => Promise<string | undefined>;
    getVoiceId: (gender: Gender, language?: Language | null) => PollyVoice | null;
}

export const usePolly = (): IUsePolly => {
    const { userProfile } = useAppContext();
    const { saveAudioToStorage, constructAudioFileKey } = useStorage();

    //     // used for buckets
    // const client = new S3Client({
    //     region: REGION,
    //     credentials: fromCognitoIdentityPool({
    //         client: new CognitoIdentityClient({ region: REGION }),
    //         identityPoolId: IDENTITY_POOL_ID,
    //     }),
    // });
    // Configure AWS Polly with credentials
    // const polly = new Polly({
    //     credentials: speaqCredentials,
    //     region: REGION,
    // });
    // const client = new PollyClient({ region: REGION });
    //     const createBucket = async (bucketName: string): Promise<void> => {
    //         try {
    //             await client.send(new CreateBucketCommand({ Bucket: bucketName }));
    //         } catch (err) {
    //             console.error('error', err);
    //         }
    //     };
    //     const deleteBucket = async (bucketName: string): Promise<void> => {
    //         try {
    //             await client.send(new DeleteBucketCommand({ Bucket: bucketName }));
    //         } catch (err) {
    //             console.error('error', err);
    //         }
    //     };

    const getVoiceId = (gender: Gender, language: Language | null = userProfile.languageToLearn): PollyVoice | null =>
        language ? pollyVoiceMap[language][gender] : null;

    const generateMP3FromText = async (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
        // const voiceId: PollyVoice | null = getVoiceId(gender);
        if (!userProfile?.languageToLearn || !voiceId) {
            throw new Error('Cannot generate MP3 from text without a language to learn or voiceId');
        }
        /**
         * The following is for when the AWS bug for JS is fixed
        const pollyParams = {
            OutputFormat: 'mp3',
            Text: text,
            VoiceId: voiceId,

            // optional params
            Engine: 'neural',
            LanguageCode: undefined,
            LexiconNames: undefined,
            SampleRate: undefined,
            SpeechMarkTypes: undefined,
            TextType: undefined,
        };
        const data = await polly.synthesizeSpeech(pollyParams);

        if (data.AudioStream instanceof Uint8Array) {
            const base64 = data.AudioStream.toString();
            const fileName = constructAudioFileKey(text, voiceId);

            await saveAudioToStorage(fileName, base64, voiceId);
            return fileName;
        } else {
            console.error('data.AudioStream is not a Uint8Array');
        }
            return undefined;
         */

            
        // This is for when the above doesn't work.
        return await generateFromBackup(text, voiceId)
            .then((base64) => {
                if (base64) {
                    const fileName = constructAudioFileKey(text, voiceId);
                    saveAudioToStorage(fileName, base64, voiceId);
                    return fileName;
                }
                return undefined;
            })
            .catch((error) => {
                console.warn('generateFromBackup Error:', error);
                return undefined;
            });
    };

    const generateFromBackup = async (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
        const base64 = await fetch(BACKUP_POLLY_POST_URL, {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, voiceId }),
        })
            .then((res) => Promise.resolve(res.json()))
            .catch((error) => {
                console.error('Error:', error);
                return undefined;
            });
        return base64['audio'];
    };


    return {
        generateMP3FromText,
        getVoiceId,
    };
};
