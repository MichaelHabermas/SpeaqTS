import { type IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { type AppDataAction, AppDataActionType } from './AppDataAction';
import { defaultAppData } from './defaultAppData';
import { type IGameOption } from '@/src/ts/interfaces/IGameOption';
import { type GamesLevels } from '@/src/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/src/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { type Deck } from '@/src/ts/enums/Deck';
import { type Game } from '@/src/ts/enums/Game';

export interface IAppData {
  /** Gender, user lang, learning lang */
  userProfile: IUserProfile;
  /** Current game, level, and deck */
  gameSettings: IGameSettings;
  /** Available Decks */
  deckOptions: Record<Game, IGameOption<Deck>[]>;
  /** Available Games */
  gameOptions: IGameOption<Game>[];
  /** Data for the user's progress, by Game */
  gameLevelOptions: GamesLevels;
  /** Game characters by language */
  gameChars: IGameCharacter[];
}

export const appDataReducer = (state: IAppData, action: AppDataAction): IAppData => {
  const { currentGame, currentDeckName } = state.gameSettings;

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
    case AppDataActionType.SetLevelOptions: {
      return { ...state, gameLevelOptions: action.payload };
    }
    case AppDataActionType.SetGameCharacters: {
      return { ...state, gameChars: action.payload };
    }
    case AppDataActionType.UpdateLevelOptions: {
      if (!currentDeckName) {
        throw new Error('Deck must be set before updating levels.');
      }

      return {
        ...state,
        gameLevelOptions: {
          ...state.gameLevelOptions,
          [currentGame]: {
            ...state.gameLevelOptions[currentGame],
            [currentDeckName]: action.payload,
          },
        },
      };
    }
    default: {
      return state;
    }
  }
};
