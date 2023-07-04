// import { Polly } from '@aws-sdk/client-polly';
// eslint-disable-next-line import/no-unresolved
import { ACCESS_KEY_ID, BACKUP_POLLY_POST_URL, REGION, SECRET_ACCESS_KEY } from '@env';
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid'; // this looks unused, but actually required for the polyfill to work

import { PollyVoice } from './PollyVoice';
import { pollyVoiceMap } from './pollyVoiceMap';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';

// import { constructAudioFileKey } from '../appStorage/memoryStorageUtils';
// import { useStorage } from '../appStorage/useStorage';
// interface IAwsCredentials {
//     accessKeyId: string;
//     secretAccessKey: string;
// }
// const speaqCredentials: IAwsCredentials = {
//     accessKeyId: ACCESS_KEY_ID,
//     secretAccessKey: SECRET_ACCESS_KEY,
// };
// // Configure AWS Polly with credentials
// const polly = new Polly({
//     credentials: speaqCredentials,
//     region: REGION,
// });
    
interface IUsePolly {
    generateMP3FromText: (text: string, voiceId: PollyVoice | null) => Promise<string | undefined>;
    getVoiceId: (gender: Gender, language?: Language | null) => PollyVoice | null;
}

export const usePolly = (): IUsePolly => {
    const { userProfile } = useAppContext();
    // const { saveAudioToStorage } = useStorage();

    const getVoiceId = (gender: Gender, language: Language | null = userProfile.languageToLearn): PollyVoice | null =>
        language ? pollyVoiceMap[language][gender] : null;

    const generateMP3FromText = async (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
        if (!userProfile?.languageToLearn || !voiceId) {
            throw new Error('Cannot generate MP3 from text without a language to learn or voiceId');
        }

        return generateFromBackup(text, voiceId);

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
            const fileName = await constructAudioFileKey(text, voiceId);

            await saveAudioToStorage(fileName, base64, voiceId);
            return fileName;
        } else {
            console.error('data.AudioStream is not a Uint8Array');
        }
        return undefined; */
    };

    // local server backup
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
