import { characters } from '@/data/characters';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { type IAppData } from './appDataReducer';
import { Game } from '@/ts/enums/Game';
import { Gender } from '@/ts/enums/Gender';
import { Language } from '@/ts/enums/Language';
import { defaultGameLevels } from '@/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/ts/interfaces/IUserProfile';
import { createDeckOptions } from '@/utils/createDeckOptions';
import { createGameOptions } from '@/utils/createGameOptions';

export const defaultUserProfile: IUserProfile = {
  userGender: Gender.Female,
  userLanguage: Language.English,
  languageToLearn: null,
  playerChar: { ...characters[0], name: 'Jessica', charVoice: PollyVoice.Kendra },
} as const;

const defaultGameSettings: IGameSettings = {
  currentGame: Game.MatchAndMemory,
  currentLevel: 1,
  currentDeckName: null,
} as const;

export const defaultAppData: IAppData = {
  userProfile: defaultUserProfile,
  gameSettings: defaultGameSettings,
  deckOptions: {
    [Game.MatchAndMemory]: createDeckOptions(),
    [Game.GoFish]: createDeckOptions(),
  },
  gameOptions: createGameOptions(),
  gameLevelOptions: defaultGameLevels,
  gameChars: [],
};
