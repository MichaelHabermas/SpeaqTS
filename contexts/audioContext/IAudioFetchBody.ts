import { PollyVoice } from '@/utils/polly/PollyVoice';

export interface IHashKey {
    hashed_key: string;
}

export interface IHashFetch {
    sentence: string;
}

export interface IAudioRequest extends IHashFetch {
    voice: PollyVoice;
}

export interface IAudioFetch extends IAudioRequest, IHashKey {}

export interface IAudioFetchBody extends IAudioFetch {
    table_name: string;
    auth_key: string;
}
