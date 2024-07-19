import { IAudioRequest } from '@/contexts/audioContext/IAudioFetchBody';
import { MutableRefObject } from 'react';

export interface IAudioContext {
  handlePlayAudio: (audioRequest: IAudioRequest) => void;
  isAudioClearedRef: MutableRefObject<boolean>;
  isAudioPlayingRef: MutableRefObject<boolean>;
  handleAudioOops: () => void;
}
