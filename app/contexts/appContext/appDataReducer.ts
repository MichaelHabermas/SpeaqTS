import { AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData } from './defaultAppData';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { Decks } from '../../ts/types';
import { deckShuffle } from '../../utils/gameLogic';

export interface IAppData {
    userProfile: IUserProfile;
    gameSettings: IGameSettings;
    currentDeck: ICard[];
    deckOptions: IGameDeck[];
    levelOptions: IGameLevel[];
    decks: Decks;
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
    console.log('levelOptions:', state.levelOptions);
    console.log('levelOption * * * *:', state.levelOptions.find((level) => level.isSelected));
    switch (action.type) {
        case AppDataActionType.SetAppData: {
            return {
                ...state,
                ...action.payload,
            };
        }
        case AppDataActionType.UpdateGameLevel: {
            return {
                ...state,
                gameSettings: {
                    ...state.gameSettings,
                    currentLevel: action.payload.currentLevel,
                },
                levelOptions: action.payload.levelOptions,
            };
        }
        case AppDataActionType.UpdateDeckSelection: {
            return {
                ...state,
                gameSettings: {
                    ...state.gameSettings,
                    currentDeckName: action.payload.currentDeckName,
                },
                deckOptions: action.payload.deckOptions,
            };
        }
        case AppDataActionType.IncrementGameLevel: {
            return {
                ...state,
                gameSettings: {
                    ...state.gameSettings,
                    currentLevel: action.payload,
                },
            };
        }
        case AppDataActionType.ResetProfile: {
            return {
                ...state,
                ...defaultAppData,
                deckOptions: action.payload,
            };
        }
        case AppDataActionType.ShuffleDeck: {
            return {
                ...state,
                currentDeck: deckShuffle(state.currentDeck),
            };
        }
        case AppDataActionType.UpdateCurrDeck: {
            return {
                ...state,
                currentDeck: action.payload,
            };
        }
        case AppDataActionType.ResetDeckOptions: {
            return {
                ...state,
                deckOptions: action.payload,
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
