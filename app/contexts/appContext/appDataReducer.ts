import { AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData, defaultGameData } from './defaultAppData';
import { languageLevels } from '../../data/languageLevels';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Decks, Levels } from '../../ts/types';

export interface IGameData {
    levels: Levels | null; // level number: ILevel (stars, sentences, unlocked, completed)
    currentDeck: ICard[]; // does this belong in local storage?
}

export interface IAppData {
    userProfile: IUserProfile;
    gameSettings: IGameSettings;
    gameData: IGameData;
    deckOptions: IGameDeck[];
    levelOptions: IGameLevel[];
    decks: Decks; // TODO: need to deal with this, don't really use this?
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
    switch (action.type) {
        case AppDataActionType.SetAppData: {
            return { ...state, ...action.payload };
        }
        case AppDataActionType.UpdateGameLevel: {
            return {
                ...state,
                levelOptions: action.payload.levelOptions,
                gameSettings: { ...state.gameSettings, currentLevelNumber: action.payload.currentLevelNumber },
            };
        }
        case AppDataActionType.UpdateDeckSelection: {
            return {
                ...state,
                gameSettings: { ...state.gameSettings, currentDeckName: action.payload.currentDeckName },
                deckOptions: action.payload.deckOptions,
            };
        }
        case AppDataActionType.IncrementGameLevel: {
            return {
                ...state,
                gameSettings: { ...state.gameSettings, currentLevelNumber: action.payload },
            };
        }
        case AppDataActionType.ResetProfile: {
            return {
                ...state,
                ...defaultAppData,
            };
        }
        case AppDataActionType.ResetLevels: {
            return {
                ...state,
                gameData: {
                    ...defaultGameData,
                    levels: state.userProfile.languageToLearn
                        ? languageLevels[state.gameSettings.currentGame][state.userProfile.languageToLearn]
                        : null,
                }
            };
        }
        case AppDataActionType.UpdateCurrDeck: {
            return {
                ...state,
                gameData: {
                    ...state.gameData,
                    currentDeck: action.payload,
                }
            };
        }
        case AppDataActionType.UpdateLevelOptions: {
            return {
                ...state,
                levelOptions: action.payload,
            };
        }
        case AppDataActionType.UpdateUserProfile: {
            return {
                ...state,
                userProfile: action.payload,
            };
        }
        default: {
            return state;
        }
    }
};
