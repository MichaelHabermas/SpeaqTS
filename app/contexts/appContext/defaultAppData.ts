import { IAppData } from './appDataReducer';
import { decks } from '../../data/decks';
import { Game } from '../../ts/enums/Game';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile, StoredStars } from '../../ts/interfaces/IUserProfile';
import { createDeckOptions } from '../../utils/gameLogic';

const defaultStoredStars: StoredStars = {
    [Language.English]: 0,
    [Language.Spanish]: 0,
    [Language.French]: 0,
    [Language.Italian]: 0,
    [Language.German]: 0,
    [Language.Russian]: 0,
} as const;

export const defaultUserProfile: IUserProfile = {
    gender: Gender.Female,
    userLanguage: Language.English,
    languageToLearn: null,
    starsByLanguage: defaultStoredStars,
} as const;

const defaultGameSettings: IGameSettings = {
    currentGame: Game.MatchAndMemory,
    currentLevel: null,
    currentDeckName: null,
} as const;

export const defaultAppData: IAppData = {
    userProfile: defaultUserProfile,
    gameSettings: defaultGameSettings,
    currentDeck: [],
    deckOptions: createDeckOptions(),
    levelOptions: [],
    decks: { ...decks }, // TODO: need to deal with this, don't really use this
};
