import { PollyVoice } from '../../utils/polly/PollyVoice';

export interface IAudioFetchBody {
    table_name: string;
    sentence: string;
    voice: PollyVoice;
    hashed_key: string;
}
