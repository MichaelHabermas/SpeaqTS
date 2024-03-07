import { IAudioRequest } from './AudioContextProvider';

export interface IAudioContext {
    handlePlayAudio: (audioRequest: IAudioRequest) => void;
    isAudioCleared: boolean;
    testAudioConnection: () => Promise<string | undefined>;
}
