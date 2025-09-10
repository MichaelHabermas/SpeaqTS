import { characters } from '@/src/data/characters';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';
import { type IAppData } from './appDataReducer';
import { Game } from '@/src/ts/enums/Game';
import { Gender } from '@/src/ts/enums/Gender';
import { Language } from '@/src/ts/enums/Language';
import { defaultGameLevels } from '@/src/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/src/ts/interfaces/IGameSettings';
import { type IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { createDeckOptions } from '@/src/utils/createDeckOptions';
import { createGameOptions } from '@/src/utils/createGameOptions';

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
