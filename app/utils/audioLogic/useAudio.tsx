import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';

import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { constructBase64AudioUri } from '../polly/pollyUtils';
import { PollyVoice } from '../polly/PollyVoice';

interface IUseAudio {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voiceId: PollyVoice) => Promise<void>;
}

export const useAudio = (): IUseAudio => {
    const { checkForAudioFile } = useAppContext();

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
        // this will come from the reducer
        const audioFileData = await checkForAudioFile(text, voiceId);

        if (audioFileData) {
            await playAudio(audioFileData);
        } else {
            alert('No audio file found.');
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
