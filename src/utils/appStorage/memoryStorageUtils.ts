import { IAudioRequest } from '@/src/contexts/audioContext/IAudioFetchBody';
import { hashStringToKey } from '../hashStringToKey';

export const constructAudioFileKey = (audioRequest: IAudioRequest): string => {
  const hashedSentence: string = hashStringToKey(audioRequest.sentence);
  return `${audioRequest.voice}_${hashedSentence}.mp3`;
};
