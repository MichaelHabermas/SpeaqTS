import { type IGameLevel, Stars } from '@/src/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/src/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/src/ts/interfaces/IUserProfile';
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
