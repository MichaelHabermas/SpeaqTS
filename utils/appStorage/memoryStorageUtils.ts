import { hashStringToKey } from '../hashStringToKey';
import { PollyVoice } from '../polly/PollyVoice';

export const constructAudioFileKey = (text: string, speaker: PollyVoice): string => {
    const audioFile: string = hashStringToKey(text);
    return `${speaker}_${audioFile}.mp3`;
};
