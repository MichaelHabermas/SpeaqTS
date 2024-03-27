import { IAudioRequest } from '@/contexts/audioContext/IAudioFetchBody';

export interface IAudioContext {
    handlePlayAudio: (audioRequest: IAudioRequest) => void;
    isAudioCleared: boolean;
    testAudioConnection: () => Promise<string | undefined>;
}
