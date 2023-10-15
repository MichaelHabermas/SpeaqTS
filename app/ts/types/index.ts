import { DeckName } from '../enums/DeckName';
import { Game } from '../enums/Game';
import { Language } from '../enums/Language';
import { IDeckSettings } from '../interfaces/IDeckSettings';
import { ILevel } from '../interfaces/ILevel';

// TODO: change string to number?
export type Levels = Record<string, ILevel>;

export type Decks = Record<DeckName, IDeckSettings>;

export type LanguageMap = Record<Language, string>;

export type LanguageLevels = Record<Language, Levels>;

export type GameLevels = Record<Game, LanguageLevels>;
