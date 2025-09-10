import { IAudioRequest } from '@/src/contexts/audioContext/IAudioFetchBody';
import { MutableRefObject } from 'react';

export interface IAudioContext {
  handlePlayAudio: (audioRequest: IAudioRequest) => void;
  isAudioClearedRef: MutableRefObject<boolean>;
  isAudioPlayingRef: MutableRefObject<boolean>;
  handleAudioOops: () => void;
  checkAudioModuleStatus: () => Promise<void>;
  audioQueueCount: number;
  audioStatus: string;
  // New methods
  clearAudioQueue: () => void;
  pauseAudio: () => Promise<void>;
  resumeAudio: () => Promise<void>;
  isLoadingAudio: boolean;
}
