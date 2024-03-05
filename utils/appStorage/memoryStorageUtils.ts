import { IAudioRequest } from '@/contexts/audioContext/AudioContextProvider';
import { hashStringToKey } from '../hashStringToKey';

export const constructAudioFileKey = (audioRequest: IAudioRequest): string => {
    const hashedSentence: string = hashStringToKey(audioRequest.sentence);
    return `${audioRequest.voice}_${hashedSentence}.mp3`;
};
