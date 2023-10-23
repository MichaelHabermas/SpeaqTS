import { IAppData } from './appDataReducer';
import { Deck } from '../../ts/enums/Deck';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';

export enum AppDataActionType {
    SetAppData = 'SET_APP_DATA',
    UpdateGameLevel = 'UPDATE_GAME_LEVEL',
    UpdateDeckSelection = 'UPDATE_DECK_SELECTION',
    ResetProfile = 'RESET_PROFILE',
    ResetLevels = 'RESET_LEVELS',
    IncrementGameLevel = 'INCREMENT_GAME_LEVEL',
    UpdateCurrDeck = 'UPDATE_CURR_DECK',
    UpdateLevelOptions = 'UPDATE_LEVEL_OPTIONS',
    UpdateUserProfile = 'UPDATE_USER_PROFILE',
    UpdateLevelStars = 'UPDATE_LEVEL_STARS'
}

export interface IDeckSelectionUpdate {
    currentDeckName: Deck;
    deckOptions: IGameDeck[]
}

export interface IGameLevelUpdate {
    currentLevelNumber: number;
    levelOptions: IGameLevel[]
}

interface ISetAppData {
    type: AppDataActionType.SetAppData;
    payload: IAppData;
}

interface IUpdateGameLevel {
    type: AppDataActionType.UpdateGameLevel;
    payload: IGameLevelUpdate;
}

interface IIncrementGameLevel {
    type: AppDataActionType.IncrementGameLevel;
    payload: number;
}

interface IUpdateDecks {
    type: AppDataActionType.UpdateDeckSelection;
    payload: IDeckSelectionUpdate;
}

interface IUpdateCurrDeck {
    type: AppDataActionType.UpdateCurrDeck;
    payload: ICard[];
}

interface IResetProfile {
    type: AppDataActionType.ResetProfile;
}

interface IResetLevels {
    type: AppDataActionType.ResetLevels;
}

interface IUpdateLevelOptions {
    type: AppDataActionType.UpdateLevelOptions;
    payload: IGameLevel[];
}

interface IUpdateUserProfile {
    type: AppDataActionType.UpdateUserProfile;
    payload: IUserProfile;
}

export type AppDataAction =
    ISetAppData
    | IUpdateGameLevel
    | IUpdateUserProfile
    | IUpdateLevelOptions
    | IUpdateCurrDeck
    | IUpdateDecks
    | IResetProfile
    | IResetLevels
    | IIncrementGameLevel;
