import { Audio } from 'expo-av';
import React from 'react';

import { usePolly } from './usePolly';
import { useStorage } from './useStorage';
import { Gender } from '../../ts/enums/Gender';

interface IUseAudio {
    playAudio: (text: string) => Promise<void>;
    handlePlayAudio: (text: string, gender: Gender) => Promise<void>
}

export const useAudio = (): IUseAudio => {

    const { generateMP3FromText } = usePolly();
    const { saveMP3ToLocalStorage, constructAudioFileUri, checkIfAudioFileExists } = useStorage();

    const soundObject = new Audio.Sound();

    const handlePlayAudio = async (text: string, gender: Gender): Promise<void> => {
        const audioFileExists = await checkIfAudioFileExists(text);
        const audioFileUri: string = constructAudioFileUri(text);

        if (!audioFileExists) {
            generateMP3FromText(text, gender)
                .then((blob: Blob | undefined) => {
                    if (!blob) {
                        throw new Error('No blob returned from generateMP3FromText');
                    }
                    saveMP3ToLocalStorage(audioFileUri, blob);
                })
                .then(() => playAudio(audioFileUri))
                .catch((error: Error) => console.error('Error generating MP3 from text:', error));
        }
        // await playAudio(audioFileUri);
    };

    /**
     * This works with TEST_AUDIO_WEB .mp3 for both iOS and Android
     **/
    const playAudio = async (fileUri: string): Promise<void> => {

        // const audioImport = require(fileUri);
        // console.log('audioImport', audioImport);

        // try {
        //     await soundObject.loadAsync(require(audioImport));
        //     await soundObject.playAsync();
        //     await soundObject.unloadAsync(); // need this?
        // } catch (error) {
        //     console.error('Error playing audio:', error);
        // }
    };

    return {
        playAudio,
        handlePlayAudio,
    };
};
