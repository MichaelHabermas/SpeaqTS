import { AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData, defaultGameData } from './defaultAppData';
import { language_levels } from '../../data/language_levels';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Decks, Levels } from '../../ts/types';

export interface IGameData {
    levels: Levels | null;
    currentDeck: ICard[];
}

export interface IAppData {
    userProfile: IUserProfile;
    gameSettings: IGameSettings;
    gameData: IGameData; // TODO: does this belong in local storage? (i don't think so)
    deckOptions: IGameDeck[];
    levelOptions: IGameLevel[];
    decks: Decks; // TODO: need to deal with this, don't really use this? too similar to deckOptions
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
    switch (action.type) {
        case AppDataActionType.FullDataReset: {
            return { ...state, ...defaultAppData };
        }
        case AppDataActionType.SetAppData: {
            return { ...state, ...action.payload };
        }
        case AppDataActionType.UpdateUserProfile: {
            return {
                ...state,
                userProfile: { ...state.userProfile, ...action.payload },
            };
        }
        case AppDataActionType.UpdateGameSettings: {
            return {
                ...state,
                gameSettings: { ...state.gameSettings, ...action.payload },
            };
        }
        case AppDataActionType.ResetLevels: {
            return {
                ...state,
                gameData: {
                    ...defaultGameData,
                    levels: state.userProfile.languageToLearn
                        ? language_levels[state.gameSettings.currentGame][state.userProfile.languageToLearn] // TODO: get language_levels from a call?
                        : null,
                }
            };
        }
        case AppDataActionType.UpdateCurrDeck: {
            return {
                ...state,
                gameData: { ...state.gameData, currentDeck: action.payload }
            };
        }
        case AppDataActionType.UpdateLevelOptions: {
            return {
                ...state,
                levelOptions: action.payload,
            };
        }
        default: {
            return state;
        }
    }
};
