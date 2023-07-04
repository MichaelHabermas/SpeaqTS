import { AudioAction, AudioActionType } from './AudioAction';

export type AudioData = Record<string, string>;

export const audioReducer = (state: AudioData, action: AudioAction): AudioData => {
    switch (action.type) {
        case AudioActionType.SetAudioData: {
            return {
                ...state,
                ...action.payload,
            };
        }
        default: {
            return state;
        }
    }
};
