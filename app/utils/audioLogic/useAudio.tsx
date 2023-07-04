import { Audio } from 'expo-av';
import React, { useRef } from 'react';

import { checkForAudioFile, constructLocalStorageUri } from '../appStorage/memoryStorageUtils';
import { PollyVoice } from '../polly/PollyVoice';
import { usePolly } from '../polly/usePolly';

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voiceId: PollyVoice) => Promise<void>;
    canPlayAudio: boolean;
}

export const useAudio = (): IUseAudio => {
    const { generateMP3FromText } = usePolly();

    const loadedAudioFiles = useRef<string[]>([]);
    const canPlayAudio = loadedAudioFiles.current.length < 1;

    const handlePlayAudio = async (text: string, voiceId: PollyVoice): Promise<void> => {
        let audioFileName = await checkForAudioFile(text, voiceId);

        if (!audioFileName) {
            await generateMP3FromText(text, voiceId)
                .then(async (fileName: string | undefined) => {
                    if (!fileName) {
                        throw new Error('No fileName returned from generateMP3FromText');
                    }
                    await playAudio(fileName);
                })
                .catch((error: Error) => console.error('Error generating MP3 from text:', error));
        } else {
            await playAudio(audioFileName);
        } 
    };

    const createSoundObj = (): Audio.Sound => {
        const soundObject = new Audio.Sound();

        soundObject.setOnPlaybackStatusUpdate((status) => {
            const uriToCheck: string | undefined = status['uri'];
            const isPresent: string | undefined = loadedAudioFiles.current.find((item) => item === uriToCheck);

            if (status['isPlaying'] && uriToCheck && !isPresent) {
                loadedAudioFiles.current = [...loadedAudioFiles.current, uriToCheck];
            }
            if (status['didJustFinish']) {
                soundObject.unloadAsync();
                loadedAudioFiles.current = loadedAudioFiles.current.filter((item) => item !== uriToCheck);
            }
        });
        return soundObject;
    };

    const playAudio = async (fileName: string): Promise<void> => {
        try {
            const soundObj = createSoundObj();
            const uriToPlay = await constructLocalStorageUri(fileName);

            await soundObj.loadAsync({ uri: uriToPlay })
                .then(() => soundObj.playAsync())
                .catch((error) => console.error('Error loading/playing audio:', error));
        } catch (error) {
            console.error('playAudio() error:', error);
        }
    };

    return {
        playAudio,
        handlePlayAudio,
        canPlayAudio,
    };
};
