import { IAppData } from './appDataReducer';
import { GamesLevels, IGameLevel } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';

export enum AppDataActionType {
    SetAppData = 'SET_APP_DATA',
    UpdateGameSettings = 'UPDATE_GAME_SETTINGS',
    FullDataReset = 'FULL_DATA_RESET',
    ResetLevels = 'RESET_LEVELS',
    UpdateLevelOptions = 'UPDATE_LEVEL_OPTIONS',
    SetLevelOptions = 'SET_LEVEL_OPTIONS',
    UpdateUserProfile = 'UPDATE_USER_PROFILE',
}

interface IFullDataReset {
    type: AppDataActionType.FullDataReset;
}

interface ISetAppData {
    type: AppDataActionType.SetAppData;
    payload: IAppData;
}

interface IUpdateUserProfile {
    type: AppDataActionType.UpdateUserProfile;
    payload: Partial<IUserProfile>;
}

interface IUpdateGameSettings {
    type: AppDataActionType.UpdateGameSettings;
    payload: Partial<IGameSettings>;
}

interface IResetLevels {
    type: AppDataActionType.ResetLevels;
}

interface IUpdateLevelOptions {
    type: AppDataActionType.UpdateLevelOptions;
    payload: IGameLevel[];
}

interface ISetLevelOptions {
    type: AppDataActionType.SetLevelOptions;
    payload: GamesLevels;
}

export type AppDataAction =
    | ISetAppData
    | IUpdateGameSettings
    | ISetLevelOptions
    | IUpdateUserProfile
    | IUpdateLevelOptions
    | IFullDataReset
    | IResetLevels;
