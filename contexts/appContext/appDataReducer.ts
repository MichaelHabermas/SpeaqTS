import { AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData } from './defaultAppData';
import { memory_levels } from '@/data/memory_levels';
import { IGameOption } from '@/ts/interfaces/IGameOption';
import { GamesLevels } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { Deck } from '@/ts/enums/Deck';
import { Game } from '@/ts/enums/Game';

export interface IAppData {
    userProfile: IUserProfile;
    gameSettings: IGameSettings;
    levels: Levels | null;
    deckOptions: IGameOption<Deck>[];
    gameOptions: IGameOption<Game>[];
    gameLevelOptions: GamesLevels;
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
    const { currentGame } = state.gameSettings;
    const { languageToLearn } = state.userProfile;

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
                levels: languageToLearn ? memory_levels[languageToLearn] : null, // TODO: fix me
            };
        }
        case AppDataActionType.SetLevelOptions: {
            return {
                ...state,
                gameLevelOptions: action.payload,
            };
        }
        case AppDataActionType.UpdateLevelOptions: {
            return {
                ...state,
                gameLevelOptions: {
                    ...state.gameLevelOptions,
                    [currentGame]: action.payload,
                },
            };
        }
        default: {
            return state;
        }
    }
};
