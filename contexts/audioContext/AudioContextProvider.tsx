import { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess, InterruptionModeAndroid } from 'expo-av';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioContext } from './IAudioContext';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { IAudioFetchBody } from './IAudioFetchBody';
import { IRequestData } from '@/ts/interfaces/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/utils/polly/pollyUtils';
import { removeConsecutiveDuplicates } from '@/utils/removeConsecutiveDuplicates';
import { cloneDeep, isEqual } from 'lodash';

const apiUrl = 'https://colorful-lime-mackerel.cyclic.app';
// const apiUri = 'http://192.168.1.207:3333/audio/get_audio_data'; // local

interface IHashKey {
    hash_key: string;
}
interface IHashFetch {
    sentence: string;
}
export interface IAudioRequest extends IHashFetch {
    voice: PollyVoice
}
interface IAudioFetch extends IAudioRequest, IHashKey {}

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
    const { userProfile } = useAppContext();

    const [sound, setSound] = useState<Audio.Sound | undefined>();
    const [audioQueue, setAudioQueue] = useState<IAudioRequest[]>([]);
    const [shouldPlayNextAudio, setShouldPlayNextAudio] = useState<boolean>(true);

    const constructAudioTableName = (): string => `speaq_${userProfile.languageToLearn}`.toLowerCase();
    // Test Me
    const isAudioCleared: boolean = !audioQueue.length && shouldPlayNextAudio;

    const testAudioConnection = async (): Promise<string | undefined> => {
        const reqUri = `${apiUrl}/audio/hash`;
        const fetchBody: IHashFetch = { sentence: 'hi' };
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

    const fetchAudioJson = async (audioRequest: IAudioFetch): Promise<IAudioFileData> => {
        if (!userProfile.languageToLearn) {
            throw new Error('Game not set up. Set Language to learn.');
        }
        const { hash_key, sentence, voice } = audioRequest;
        const audioTableName: string = constructAudioTableName();
        const fetchBody: IAudioFetchBody = { table_name: audioTableName.trim(), hashed_key: hash_key.trim(), voice, sentence: sentence.trim() };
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

    const checkForAudioFile = async (audioRequest: IAudioRequest): Promise<string | undefined> => {
        const hashedKey: string = constructAudioFileKey(audioRequest);
        const isAudioInLocalCache = false; // not yet created

        // check local cache (also, TODO: make local cache)
        if (isAudioInLocalCache) {
            // if in cache, return audio
            // return localCache.fileKey;
        }

        const audioDbRes: IAudioFileData = await fetchAudioJson({ hash_key: hashedKey, ...audioRequest });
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

    const isAVPlaybackStatusSuccess = (res: AVPlaybackStatus | void): res is AVPlaybackStatusSuccess => {
        return (res as AVPlaybackStatusSuccess).didJustFinish !== undefined;
    };

    const unloadSound = async(sound: Audio.Sound | undefined): Promise<void | AVPlaybackStatus | undefined> => {
        return await sound?.unloadAsync().catch((e) => console.error('Error unloading sound: ', e));
    };

    const onPlaybackStatusUpdate = async (playbackStatus: AVPlaybackStatus): Promise<void> => {
        if (isAVPlaybackStatusSuccess(playbackStatus) && playbackStatus.didJustFinish) {
            await unloadSound(sound);
            setShouldPlayNextAudio(true);
        }
    };

    const playAudio = async (audioString: string): Promise<void> => {
        const uri = constructBase64AudioUri(audioString);
        const soundObj = new Audio.Sound(); 
        soundObj.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
        setSound(soundObj);

        try {
            await enableAudio();
            await soundObj
                .loadAsync({ uri }, { shouldPlay: true })
                .catch((error) => console.error('Error loading audio: ', error));
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    const handlePlayAudio = (audioRequest: IAudioRequest): void => {
        setAudioQueue((prev) => {
            const newQueue = removeConsecutiveDuplicates([...prev, audioRequest]);
            return !isEqual(newQueue, prev) ? newQueue : prev;
        });
    };

    const handlePlayNextAudio = async (audioRequest: IAudioRequest): Promise<void> => {
        const audioFileData: string | undefined = await checkForAudioFile(audioRequest);

        if (audioFileData) {
            await playAudio(audioFileData);
        } else {
            alert('No audio file found.');
        }
    };

    useEffect(() => {
        if (audioQueue.length > 0 && shouldPlayNextAudio) {
            const currentAudioQueue = cloneDeep(audioQueue);
            const audioToPlay = currentAudioQueue.shift();

            if (audioToPlay) {
                setAudioQueue(currentAudioQueue);
                setShouldPlayNextAudio(false);
                handlePlayNextAudio(audioToPlay);
            }
        }
    }, [sound, audioQueue, shouldPlayNextAudio]);

    // Maybe delete
    // useEffect(() => {
    //     return sound ? unloadSound(sound) : undefined;
    // }, [sound]);

    // useEffect(() => {
    //     console.log('audioQueue', audioQueue.map((audio) => audio.sentence));
    // }, [audioQueue]);

    // useEffect(() => {
    //     console.log('isAudioCleared', isAudioCleared);
    // }, [isAudioCleared]);

    return { handlePlayAudio, isAudioCleared, testAudioConnection };
};

export function useAudioContext(): IAudioContext {
    return useContext(AudioContext);
}

export function ProvideAudioContext({ children }): ReactElement {
    const contextValue: IAudioContext = useProvideAudio();
    return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
}
