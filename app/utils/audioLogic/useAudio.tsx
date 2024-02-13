import { Audio } from 'expo-av';
import { InterruptionModeAndroid } from 'expo-av/src/Audio.types';
import { useEffect, useState } from 'react';

import { IAudioFetchBody } from './IAudioFetchBody';
import { IAudioFileData } from './IAudioFileData';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { constructAudioFileKey } from '../appStorage/memoryStorageUtils';
import { IRequestData } from '../IRequestData';
import { constructBase64AudioUri } from '../polly/pollyUtils';
import { PollyVoice } from '../polly/PollyVoice';

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voice: PollyVoice) => Promise<void>;
    testAudioConnection: () => Promise<string>;
}

export const useAudio = (): IUseAudio => {
    const { gameSettings, userProfile } = useAppContext();

    const [sound, setSound] = useState<Audio.Sound | undefined>();

    const constructAudioTableName = (): string => `${gameSettings.currentGame}_${userProfile.languageToLearn}`.toLowerCase();

    const testAudioConnection = async (): Promise<string> => {
        const reqUri = 'http://192.168.1.207:3333/audio/hash/hi';
        const resp: void | Response = await fetch(reqUri).catch((e) => console.warn('Error fetching test: ', e));
        const convertedRes = await resp?.json().catch((e) => console.warn('Error fetching test 2: ', e));
        return convertedRes.key;
    };

    const fetchAudioJson = async (audioKey: string, sentence: string, voice: PollyVoice): Promise<IAudioFileData> => {
        const audioTableName: string = constructAudioTableName();
        const fetchBody: IAudioFetchBody = { table_name: audioTableName, hashed_key: audioKey, voice, sentence };

        if (!gameSettings.currentGame || !userProfile.languageToLearn) {
            throw new Error('Game not set up.' + gameSettings.currentGame + userProfile.languageToLearn);
        }

        try {
            // TODO: make these uris Expo env vars
            const reqUri = 'http://192.168.1.207:3333/audio/get_audio_data'; // local
            // const reqUri: string = 'https://speaqbenest-628xvj9l.b4a.run/audio/get_audio_data'; // prod

            const reqData: IRequestData = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(fetchBody),
                timeout: 30000,
            };

            const resp: void | Response = await fetch(reqUri, reqData).catch((e) => console.warn('Error fetching audio: ', e));
            return resp?.json().catch((e) => console.warn('Error fetching audio: ', e));
        } catch (e) {
            throw new Error('No audio data found' + e);
        }
    };

    const checkForAudioFile = async (text: string, voice: PollyVoice): Promise<string | undefined> => {
        const fileKey: string = constructAudioFileKey(text, voice);
        const isAudioInLocalCache = false; // not yet created

        // check local cache (also, TODO: make local cache)
        if (isAudioInLocalCache) {
            // if in cache, return base64audiostring
            //  return localCache.fileKey;
        }

        const audioDbRes: IAudioFileData = await fetchAudioJson(fileKey, text, voice);
        // TODO: store audioDbRes in local cache
        // addToLocalCache()
        return audioDbRes.base64audiostring;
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
                .catch((error) => console.error('Error' + ' loading' + ' audio:' + ' ', error));

            if (soundObj._loaded) {
                console.log('loaded');
            }
            await soundObj.playAsync().catch((error) => console.error('Error playing audio: ', error));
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
