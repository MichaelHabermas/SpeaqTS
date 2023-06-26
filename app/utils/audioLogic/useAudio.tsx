import { Audio } from 'expo-av';
import React, { useEffect, useRef, useState } from 'react';

import { PollyVoice } from './PollyVoice';
import { usePolly } from './usePolly';
import { useStorage } from './useStorage';

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voiceId: PollyVoice) => Promise<void>
}

export const useAudio = (): IUseAudio => {
    const { generateMP3FromText } = usePolly();
    const { checkForAudioFile, constructLocalStorageUri } = useStorage();

    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const soundObject = useRef(new Audio.Sound());

    useEffect(() => {
        soundObject.current.setOnPlaybackStatusUpdate((status) => {
            if (status['didJustFinish']) {
                soundObject.current.unloadAsync();
                setIsPlaying(false);
            }
        });
    }, []);

    const handlePlayAudio = async (text: string, voiceId: PollyVoice): Promise<void> => {
        let audioFileName = await checkForAudioFile(text, voiceId);

        if (!audioFileName) {
            await generateMP3FromText(text, voiceId)
                .then((fileName: string | undefined) => {
                    if (!fileName) {
                        throw new Error('No fileName returned from generateMP3FromText');
                    }
                    playAudio(fileName);
                })
                .catch((error: Error) => console.error('Error generating MP3 from text:', error));
        } else {
            await playAudio(audioFileName);
        } 
    };

    const playAudio = async (fileName: string): Promise<void> => {
        if (!isPlaying) {
            setIsPlaying(true);
            try {
                await soundObject.current.loadAsync({ uri: constructLocalStorageUri(fileName) });
                await soundObject.current.playAsync();
            } catch (error) {
                console.error('Error playing audio:', error);
            }
        }
    };

    return {
        playAudio,
        handlePlayAudio,
    };
};
