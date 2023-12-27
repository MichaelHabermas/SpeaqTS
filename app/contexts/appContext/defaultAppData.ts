import { cloneDeep } from 'lodash';

import { IAppData } from './appDataReducer';
import { decks } from '../../data/decks';
import { Game } from '../../ts/enums/Game';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { createDeckOptions } from '../../utils/createDeckOptions';

export const defaultUserProfile: IUserProfile = {
    userGender: Gender.Female,
    userLanguage: Language.English,
    languageToLearn: null,
} as const;

const defaultGameSettings: IGameSettings = {
    currentGame: Game.MatchAndMemory,
    currentLevel: 1,
    currentDeckName: null,
} as const;

export const defaultAppData: IAppData = {
    userProfile: defaultUserProfile,
    gameSettings: defaultGameSettings,
    levels: null,
    deckOptions: createDeckOptions(),
    levelOptions: [],
    decks: cloneDeep(decks), // TODO: need to deal with this, don't really use this
};
