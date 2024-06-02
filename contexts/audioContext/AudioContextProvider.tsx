import { testAudio } from '@/assets/audio/testAudio/testAudio';
import { isDevMode } from '@/utils/devMode';
import { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess, InterruptionModeAndroid } from 'expo-av';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioContext } from './IAudioContext';
import { IAudioFetch, IAudioFetchBody, IAudioRequest, IHashFetch, IHashKey } from './IAudioFetchBody';
import { IRequestData } from '@/ts/interfaces/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/utils/polly/pollyUtils';
import { removeConsecutiveDuplicates } from '@/utils/removeConsecutiveDuplicates';
import { cloneDeep, isEqual } from 'lodash';
import { audioCache } from './audioCache';

const apiUrl = 'https://colorful-lime-mackerel.cyclic.app';
// const apiUri = 'http://192.168.1.207:3333/audio/get_audio_data'; // local

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
    const { userProfile } = useAppContext();

    const [sound, setSound] = useState<Audio.Sound | undefined>();
    const [audioQueue, setAudioQueue] = useState<IAudioRequest[]>([]);
    const [shouldPlayNextAudio, setShouldPlayNextAudio] = useState<boolean>(true);

    const constructAudioTableName = (): string => `speaq_${userProfile.languageToLearn}`.toLowerCase();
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
            return hashRes?.hashed_key;
        } catch (e) {
            throw new Error('No hash data found' + JSON.stringify(e));
        }
    };

    const fetchAudioJson = async (audioRequest: IAudioFetch): Promise<IAudioFileData> => {
        if (!userProfile.languageToLearn) {
            throw new Error('Game not set up. Set Language to learn.');
        }
        const { hashed_key, sentence, voice } = audioRequest;
        const audioTableName: string = constructAudioTableName();
        const fetchBody: IAudioFetchBody = {
            table_name: audioTableName.trim(),
            hashed_key: hashed_key.trim(),
            voice,
            sentence: sentence.trim(),
        };
        const reqUri: string = `${apiUrl}/audio/get_audio_data`;
        const reqData: IRequestData = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(fetchBody),
            timeout: 5000,
        };

        try {
            // Actual
            if (isDevMode) {
                // Dev testing: prevents overuse during development
                return { key: hashed_key.trim(), audio: testAudio };
            }
            const resp: void | Response = await fetch(reqUri, reqData).catch((e) => console.warn('Error fetching audio: ', e));
            return resp?.json().catch((e) => console.warn('Error fetching audio: ', e));
        } catch (e) {
            console.warn('No audio data found' + JSON.stringify(e));
            return { key: hashed_key.trim(), audio: testAudio };
        }
    };

    const checkForAudioFile = async (audioRequest: IAudioRequest): Promise<string | undefined> => {
        const hashedKey: string = constructAudioFileKey(audioRequest);
        const localAudio: string | null | void = await audioCache.get(hashedKey).catch((e) => console.error('Error checking for audio file: ', e));

        if (localAudio) {
            return localAudio;
        }

        const audioDbRes: IAudioFileData | void = await fetchAudioJson({ hashed_key: hashedKey, ...audioRequest }).catch((e) => console.error('Error fetching audio: ', e));
        audioDbRes && audioCache.put({ key: audioDbRes.key, value: audioDbRes.audio });

        return audioDbRes?.audio ?? '';
    };

    // ?? Do we need this??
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

    const unloadSound = (sound: Audio.Sound | undefined): Promise<AVPlaybackStatus | void> | undefined => {
        return sound?.unloadAsync().catch((e) => console.error('Error unloading sound: ', e));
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
            await soundObj.loadAsync({ uri }, { shouldPlay: true }).catch((error) => console.error('Error loading audio: ', error));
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

    return { handlePlayAudio, isAudioCleared, testAudioConnection };
};

export function useAudioContext(): IAudioContext {
    return useContext(AudioContext);
}

export function ProvideAudioContext({ children }): ReactElement {
    const contextValue: IAudioContext = useProvideAudio();
    return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
}
