import { AudioData } from './audioReducer';

export enum AudioActionType {
    SetAudioData = 'SET_AUDIO_DATA',
}

interface ISetAudioData {
    type: AudioActionType.SetAudioData;
    payload: AudioData;
}

export type AudioAction = ISetAudioData;
