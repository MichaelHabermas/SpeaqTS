import { Audio, Sound } from 'expo-av';
import React, { useEffect } from 'react';

import { usePolly } from './usePolly';
import { useStorage } from './useStorage';
import { Gender } from '../../ts/enums/Gender';

interface IUseAudio {
    playAudio: (text: string) => Promise<void>;
    handlePlayAudio: (text: string, gender: Gender) => Promise<void>
}

export const useAudio = (): IUseAudio => {
    const { generateMP3FromText } = usePolly();
    const { checkForAudioFile } = useStorage();

    const handlePlayAudio = async (text: string, gender: Gender): Promise<void> => {
        let audioFileUri = await checkForAudioFile(text);

        if (!audioFileUri) {
            generateMP3FromText(text, gender)
                .then((fileUri: string | undefined) => {
                    if (!fileUri) {
                        throw new Error('No fileUri returned from generateMP3FromText');
                    }
                    playAudio(fileUri);
                })
                .catch((error: Error) => console.error('Error generating MP3 from text:', error));
        } else {
            console.log('Already exists in storage, playing audio...');
            playAudio(audioFileUri);
        }
    };

    /**
     * This works with TEST_AUDIO_WEB .mp3 for both iOS and Android
     **/
    const playAudio = async (uri: string): Promise<void> => {
        const soundObject = new Audio.Sound();
        try {
            await soundObject.loadAsync({ uri });
            await soundObject.playAsync();
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    };

    return {
        playAudio,
        handlePlayAudio,
    };
};
