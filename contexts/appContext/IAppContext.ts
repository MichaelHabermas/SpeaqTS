import { type Language } from '@/ts/enums/Language';
import { ScreenName } from '@/ts/enums/ScreenName';
import { type IGameLevel, Stars } from '@/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/ts/interfaces/IUserProfile';
import { type IAppData } from './appDataReducer';

export interface IAppContext extends Omit<IAppData, 'gameLevelOptions'> {
  isProfileCreated: boolean;
  resetProfile: () => void;
  resetLevelOptions: () => void;
  incrementGameLevel: () => void;
  isChallengeLevel: boolean;
  levelOptions: IGameLevel[];
  updateGameSettings: (newSettings: Partial<IGameSettings>) => void;
  updateUserProfile: (profileUpdate: Partial<IUserProfile>) => void;
  /** For testing purposes */
  unlockAllLevelOptions: () => void;
  updateLevel: (stars: Stars) => void;
  getCurrentGameDeckTotalStars: (lvlOptions: IGameLevel[]) => number;
  getCurrentLevelStars: () => Stars;
}
