import { AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData } from './defaultAppData';
import { IGameOption } from '@/ts/interfaces/IGameOption';
import { GamesLevels } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { Deck } from '@/ts/enums/Deck';
import { Game } from '@/ts/enums/Game';
import { GameLevelsData } from '@/data/GameLevelsData';

export interface IAppData {
  /** Gender, user lang, learning lang */
  userProfile: IUserProfile;
  /** Current game, level, and deck */
  gameSettings: IGameSettings;
  /** Level data for the current game and learning lang */
  levels: Levels | null;
  /** Available Decks */
  deckOptions: Record<Game, IGameOption<Deck>[]>;
  /** Available Games */
  gameOptions: IGameOption<Game>[];
  /** Data for the user's progress, by Game */
  gameLevelOptions: GamesLevels;
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
  const { currentGame, currentDeckName } = state.gameSettings;
  const { languageToLearn } = state.userProfile;

  switch (action.type) {
    case AppDataActionType.FullDataReset: {
      return { ...state, ...defaultAppData };
    }
    case AppDataActionType.SetAppData: {
      return { ...state, ...action.payload };
    }
    case AppDataActionType.UpdateUserProfile: {
      return { ...state, userProfile: { ...state.userProfile, ...action.payload } };
    }
    case AppDataActionType.UpdateDeckOptions: {
      return {
        ...state,
        deckOptions: {
          ...state.deckOptions,
          [currentGame]: action.payload,
        },
      };
    }
    case AppDataActionType.UpdateGameSettings: {
      return { ...state, gameSettings: { ...state.gameSettings, ...action.payload } };
    }
    case AppDataActionType.ResetLevels: {
      return {
        ...state,
        levels: languageToLearn ? GameLevelsData[currentGame][languageToLearn] : null,
      };
    }
    case AppDataActionType.SetLevelOptions: {
      return { ...state, gameLevelOptions: action.payload };
    }
    case AppDataActionType.UpdateLevelOptions: {
      return {
        ...state,
        gameLevelOptions: {
          ...state.gameLevelOptions,
          [currentGame]: {
            ...state.gameLevelOptions[currentGame],
            [currentDeckName ?? Deck.Numbers1]: action.payload,
          },
        },
      };
    }
    default: {
      return state;
    }
  }
};
