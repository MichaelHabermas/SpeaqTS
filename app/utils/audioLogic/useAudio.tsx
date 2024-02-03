import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';

import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { constructAudioFileKey } from '../appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '../polly/pollyUtils';
import { PollyVoice } from '../polly/PollyVoice';

interface IAudioFetchBody {
    table_name: string;
    audio_key: string;
}

interface IAudioFileData {
    audio_file: string;
}

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voiceId: PollyVoice) => Promise<void>;
}

interface IRequestData {
    method: 'POST' | 'GET' | 'PATCH' | 'DELETE';
    headers: { 'Content-Type': 'application/json' };
    body: string;
    timeout: number;
}

export const useAudio = (): IUseAudio => {
    const { gameSettings, userProfile } = useAppContext();

    const [sound, setSound] = useState<Audio.Sound | undefined>();

    const constructAudioTableName = (): string => `${gameSettings.currentGame}_${userProfile.languageToLearn}`;

    const fetchAudioJson = async (audioKey: string): Promise<string> => {
        const newAudioTableName: string = constructAudioTableName();
        const fetchBody: IAudioFetchBody = { table_name: newAudioTableName, audio_key: audioKey };
        console.log(fetchBody);
        if (gameSettings.currentGame && userProfile.languageToLearn) {
            // const reqUri = 'http://192.168.1.207:5000/get_audio_data';
            // TODO: make this an Expo env var
            const reqUri: string = 'https://speaqbenest-628xvj9l.b4a.run/get_audio_data';
            const reqData: IRequestData = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(fetchBody),
                timeout: 30000,
            };

            const resp: void | Response = await fetch(reqUri, reqData).catch((e) => console.warn('Error fetching audio: ', e));
            const audioFileData: IAudioFileData = await resp?.json().catch((e) => console.warn('Error fetching audio: ', e));
            console.log('resp', resp);
            console.log('audioFileData', audioFileData);
            // TODO: Need error handling here
            return audioFileData.audio_file;
        } else {
            throw new Error('No audio data found');
        }
    };

    const checkForAudioFile = async (text: string, voiceId: PollyVoice): Promise<string | undefined> => {
        const fileKey: string = constructAudioFileKey(text, voiceId);
        return await fetchAudioJson(fileKey);
    };

    const playAudio = async (audioString: string): Promise<void> => {
        try {
            const uriToPlay = constructBase64AudioUri(audioString);
            const soundObj = new Audio.Sound();
            setSound(soundObj);

            await soundObj
                .loadAsync({ uri: uriToPlay })
                .then(() => soundObj.playAsync())
                .catch((error) => console.error('Error loading/playing audio: ', error));
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    const handlePlayAudio = async (text: string, voiceId: PollyVoice): Promise<void> => {
        const audioFileData: string | undefined = await checkForAudioFile(text, voiceId);

        if (audioFileData) {
            await playAudio(audioFileData);
        } else {
            alert('No audio file found.');
        }
    };

    const unloadSound = (sound: Audio.Sound): void => {
        sound.unloadAsync().catch((e) => {
            console.error('Error unloading sound: ', e);
        });
    };

    useEffect(() => {
        return sound ? unloadSound(sound) : undefined;
    }, [sound]);

    return {
        playAudio,
        handlePlayAudio,
    };
};
