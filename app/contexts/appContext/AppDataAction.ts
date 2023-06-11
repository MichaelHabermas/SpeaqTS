import { IAppData } from './appDataReducer';
import { DeckName } from '../../ts/enums/DeckName';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';

export enum AppDataActionType {
    SetAppData = 'SET_APP_DATA',
    UpdateGameLevel = 'UPDATE_GAME_LEVEL',
    UpdateDeckSelection = 'UPDATE_DECK_SELECTION',
    ResetProfile = 'RESET_PROFILE',
    IncrementGameLevel = 'INCREMENT_GAME_LEVEL',
    ShuffleDeck = 'SHUFFLE_DECK',
    UpdateCurrDeck = 'UPDATE_CURR_DECK',
    ResetDeckOptions = 'RESET_DECK_OPTIONS',
    UpdateLevelOptions = 'UPDATE_LEVEL_OPTIONS',
    UpdateUserProfile = 'UPDATE_USER_PROFILE',
}

interface ISetAppData {
    type: AppDataActionType.SetAppData;
    payload: IAppData;
}
interface IUpdateGameLevel {
    type: AppDataActionType.UpdateGameLevel;
    payload: {
        currentLevel: number;
        levelOptions: IGameLevel[]
    };
}
interface IIncrementGameLevel {
    type: AppDataActionType.IncrementGameLevel;
    payload: number;
}
interface IUpdateDecks {
    type: AppDataActionType.UpdateDeckSelection;
    payload: {
        currentDeckName: DeckName;
        deckOptions: IGameDeck[]
    };
}
interface IUpdateCurrDeck {
    type: AppDataActionType.UpdateCurrDeck;
    payload: ICard[];
}
interface IResetProfile {
    type: AppDataActionType.ResetProfile;
    payload: IGameDeck[];
}
interface IShuffleDeck {
    type: AppDataActionType.ShuffleDeck;
}
interface IResetDeckOptions {
    type: AppDataActionType.ResetDeckOptions;
    payload: IGameDeck[];
}
interface IUpdateLevelOptions {
    type: AppDataActionType.UpdateLevelOptions;
    payload: IGameLevel[];
}
interface IUpdateUserProfile {
    type: AppDataActionType.UpdateUserProfile;
    payload: IUserProfile;
}

export type AppDataAction = ISetAppData | IUpdateGameLevel | IUpdateUserProfile | IUpdateLevelOptions | IResetDeckOptions | IUpdateCurrDeck | IShuffleDeck | IUpdateDecks | IResetProfile | IIncrementGameLevel;
