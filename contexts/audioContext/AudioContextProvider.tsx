import { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { Audio, InterruptionModeAndroid } from 'expo-av';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioContext } from './IAudioContext';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { IAudioFetchBody } from './IAudioFetchBody';
import { IRequestData } from '@/utils/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/utils/polly/pollyUtils';

const apiUrl = 'https://colorful-lime-mackerel.cyclic.app';
// const apiUri = 'http://192.168.1.207:3333/audio/get_audio_data'; // local

interface IHashKey {
    hash_key: string;
}
interface IHashFetchBody {
    sentence: string;
}

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
    const { gameSettings, userProfile } = useAppContext();

    const [sound, setSound] = useState<Audio.Sound | undefined>();

    const constructAudioTableName = (): string => `speaq_${userProfile.languageToLearn}`.toLowerCase();

    const testAudioConnection = async (): Promise<string | undefined> => {
        const reqUri = `${apiUrl}/audio/hash`;
        const fetchBody: IHashFetchBody = { sentence: 'hi' };
        const reqData: IRequestData = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(fetchBody),
            timeout: 5000,
        };

        try {
            const resp: void | Response = await fetch(reqUri, reqData).catch((e) => console.warn('Error fetching hash: ', e));
            const hashRes: IHashKey = await resp?.json().catch((e) => console.warn('Error parsing hash: ', e));
            return hashRes?.hash_key;
        } catch (e) {
            throw new Error('No hash data found' + JSON.stringify(e));
        }
    };

    const fetchAudioJson = async (audioKey: string, sentence: string, voice: PollyVoice): Promise<IAudioFileData> => {
        if (!gameSettings.currentGame || !userProfile.languageToLearn) {
            throw new Error('Game not set up.' + gameSettings.currentGame + userProfile.languageToLearn);
        }

        const audioTableName: string = constructAudioTableName();
        const fetchBody: IAudioFetchBody = { table_name: audioTableName.trim(), hashed_key: audioKey.trim(), voice, sentence: sentence.trim() };
        const reqUri: string = `${apiUrl}/audio/get_audio_data`;
        const reqData: IRequestData = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(fetchBody),
            timeout: 5000,
        };

        try {
            const resp: void | Response = await fetch(reqUri, reqData).catch((e) => console.warn('Error fetching audio: ', e));
            return resp?.json().catch((e) => console.warn('Error fetching audio: ', e));
        } catch (e) {
            throw new Error('No audio data found' + JSON.stringify(e));
        }
    };

    const checkForAudioFile = async (text: string, voice: PollyVoice): Promise<string | undefined> => {
        const fileKey: string = constructAudioFileKey(text, voice);
        const isAudioInLocalCache = false; // not yet created

        // check local cache (also, TODO: make local cache)
        if (isAudioInLocalCache) {
            // if in cache, return audio
            // return localCache.fileKey;
        }

        const audioDbRes: IAudioFileData = await fetchAudioJson(fileKey, text, voice);
        // TODO: store audioDbRes in local cache
        // addToLocalCache()
        return audioDbRes.audio;
    };

    const enableAudio = async (): Promise<void> => {
        await Audio.setAudioModeAsync({
            playsInSilentModeIOS: true,
            staysActiveInBackground: false,
            interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
            shouldDuckAndroid: false,
        });
    };

    const playAudio = async (audioString: string): Promise<void> => {
        const uriToPlay = constructBase64AudioUri(audioString);
        const soundObj = new Audio.Sound();
        setSound(soundObj);

        try {
            await enableAudio();
            await soundObj
                .loadAsync({ uri: uriToPlay }, { shouldPlay: true })
                .catch((error) => console.error('Error loading audio: ', error));

            // if (soundObj._loaded) {
            //     console.log('loaded');
            // }
            // await soundObj.playAsync().catch((error) => console.error('Error playing audio: ', error));
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    const handlePlayAudio = async (text: string, voice: PollyVoice): Promise<void> => {
        const audioFileData: string | undefined = await checkForAudioFile(text, voice);

        if (audioFileData) {
            await playAudio(audioFileData);
        } else {
            alert('No audio file found.');
        }
    };

    const unloadSound = (sound: Audio.Sound): void => {
        sound.unloadAsync().catch((e) => console.error('Error unloading sound: ', e));
    };

    useEffect(() => {
        return sound ? unloadSound(sound) : undefined;
    }, [sound]);

    return {
        playAudio,
        handlePlayAudio,
        testAudioConnection,
    };
};

export function useAudioContext(): IAudioContext {
    return useContext(AudioContext);
}

export function ProvideAudioContext({ children }): ReactElement {
    const contextValue: IAudioContext = useProvideAudio();
    return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
}
