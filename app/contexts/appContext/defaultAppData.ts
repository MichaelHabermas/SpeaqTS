
import { IAppData } from './appDataReducer';
import { decks } from '../../data/base_data';
import { Games } from '../../ts/enums/Games';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { createDeckOptions } from '../../utils/gameLogic';

export const defaultUserProfile: IUserProfile = {
    gender: Gender.Female,
    userLanguage: Language.English,
    languageToLearn: null,
} as const;

const defaultGameSettings: IGameSettings = {
    currentGame: Games.MatchAndMemory,
    currentLevel: null,
    currentDeckName: null,
} as const;

export const defaultAppData: IAppData = {
    userProfile: defaultUserProfile,
    gameSettings: defaultGameSettings,
    currentDeck: [],
    deckOptions: createDeckOptions(),
    levelOptions: [],
    decks: { ...decks },
};
