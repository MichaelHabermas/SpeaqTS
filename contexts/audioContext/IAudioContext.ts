import { PollyVoice } from '@/utils/polly/PollyVoice';

export interface IAudioContext {
    playAudio: (fileName: string) => Promise<void>;
    handlePlayAudio: (text: string, voice: PollyVoice) => Promise<void>;
    testAudioConnection: () => Promise<string | undefined>;
}
