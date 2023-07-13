import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';

import { checkForAudioFile, constructAudioFileKey } from '../appStorage/memoryStorageUtils';
import { useStorage } from '../appStorage/useStorage';
import { constructBase64AudioUri, generateB64MP3FromText } from '../polly/pollyUtils';
import { PollyVoice } from '../polly/PollyVoice';

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voiceId: PollyVoice) => Promise<void>;
}

export const useAudio = (): IUseAudio => {
    const { saveAudioToStorage } = useStorage();

    const [sound, setSound] = useState<Audio.Sound | undefined>();

    const playAudio = async (audioString: string): Promise<void> => {
        try {
            const uriToPlay = constructBase64AudioUri(audioString);
            const soundObj = new Audio.Sound();
            setSound(soundObj);

            await soundObj.loadAsync({ uri: uriToPlay })
                .then(() => soundObj.playAsync())
                .catch((error) => console.error('Error loading/playing audio: ', error));
        } catch (error) {
            console.error('playAudio() error:', error);
        }
    };

    const handlePlayAudio = async (text: string, voiceId: PollyVoice): Promise<void> => {
        const audioFileData = await checkForAudioFile(text, voiceId);

        if (audioFileData) {
            await playAudio(audioFileData);
        } else {
            await generateB64MP3FromText(text, voiceId)
                .then(async (audio64: string | undefined) => {
                    if (!audio64) {
                        throw new Error('No audio64 returned from generateMP3FromText()');
                    }
                    const fileKey = await constructAudioFileKey(text, voiceId);
                    saveAudioToStorage(fileKey, audio64);
                    await playAudio(audio64);
                })
                .catch((error: Error) => console.error('Error generating MP3 from text: ', error));
        }
    };

    useEffect(() => {
        return sound ? (): void => { sound.unloadAsync(); } : undefined;
    }, [sound]);

    return {
        playAudio,
        handlePlayAudio,
    };
};
