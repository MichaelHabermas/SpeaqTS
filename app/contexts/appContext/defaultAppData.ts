import { cloneDeep } from 'lodash';

import { IAppData, IGameData } from './appDataReducer';
import { decks } from '../../data/decks';
import { Game } from '../../ts/enums/Game';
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
    currentGame: Game.MatchAndMemory,
    currentLevelNumber: null,
    currentDeckName: null,
} as const;

export const defaultGameData: IGameData = {
    levels: null,
    currentDeck: [],
};

export const defaultAppData: IAppData = {
    userProfile: defaultUserProfile,
    gameSettings: defaultGameSettings,
    gameData: defaultGameData, // TODO: need to deal with this, don't really need this here
    deckOptions: createDeckOptions(),
    levelOptions: [],
    decks: cloneDeep(decks), // TODO: need to deal with this, don't really use this
};
