import { IAudioRequest } from './AudioContextProvider';

export interface IAudioContext {
    handlePlayAudio: (audioRequest: IAudioRequest) => void;
    testAudioConnection: () => Promise<string | undefined>;
}
