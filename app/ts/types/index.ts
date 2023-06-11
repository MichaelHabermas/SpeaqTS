import { DeckName } from '../enums/DeckName';
import { Language } from '../enums/Language';
import { IDeckSettings } from '../interfaces/IDeckSettings';
import { ILevelParts } from '../interfaces/ILevelParts';

// TODO: change string to number?
export type Level = Record<string, ILevelParts>;
export type MatchAndMemLevels = Record<Language, Level>;
export type Decks = Record<DeckName, IDeckSettings>;
