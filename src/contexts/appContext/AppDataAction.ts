import { type Deck } from '@/src/ts/enums/Deck';
import { IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { type IAppData } from './appDataReducer';
import { type GamesLevels, type IGameLevel } from '@/src/ts/interfaces/IGameLevel';
import { type IGameOption } from '@/src/ts/interfaces/IGameOption';
import { type IGameSettings } from '@/src/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/src/ts/interfaces/IUserProfile';

export enum AppDataActionType {
  SetAppData = 'SET_APP_DATA',
  UpdateGameSettings = 'UPDATE_GAME_SETTINGS',
  FullDataReset = 'FULL_DATA_RESET',
  UpdateLevelOptions = 'UPDATE_LEVEL_OPTIONS',
  SetLevelOptions = 'SET_LEVEL_OPTIONS',
  UpdateUserProfile = 'UPDATE_USER_PROFILE',
  UpdateDeckOptions = 'UPDATE_DECK_OPTIONS',
  SetGameCharacters = 'SET_GAME_CHARACTERS',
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

interface IUpdateDeckOptions {
  type: AppDataActionType.UpdateDeckOptions;
  payload: IGameOption<Deck>[];
}

interface IUpdateLevelOptions {
  type: AppDataActionType.UpdateLevelOptions;
  payload: IGameLevel[];
}

interface ISetLevelOptions {
  type: AppDataActionType.SetLevelOptions;
  payload: GamesLevels;
}

interface ISetGameCharacters {
  type: AppDataActionType.SetGameCharacters;
  payload: IGameCharacter[];
}

export type AppDataAction =
  | ISetAppData
  | IUpdateGameSettings
  | ISetLevelOptions
  | IUpdateUserProfile
  | IUpdateLevelOptions
  | IFullDataReset
  | ISetGameCharacters
  | IUpdateDeckOptions;
