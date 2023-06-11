import { DeckName } from '../enums/DeckName';
import { Language } from '../enums/Language';
import { IDeckSettings } from '../interfaces/IDeckSettings';
import { ILevelParts } from '../interfaces/ILevelParts';

export type MatchAndMemLevels = Record<Language, Level>;
export type Decks = Record<DeckName, IDeckSettings>;
export type LanguageMap = Record<Language, string>;
// TODO: change string to number?
export type Level = Record<string, ILevelParts>;
