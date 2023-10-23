import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { Language } from '../enums/Language';
import { IDeckSettings } from '../interfaces/IDeckSettings';
import { ISentenceParts } from '../interfaces/ISentenceParts';

// TODO: change string to number?
export type Decks = Record<Deck, IDeckSettings>;

export type LanguageMap = Record<Language, string>;

export type Levels = Record<number, ISentenceParts[]>;

export type LanguageLevels = Record<Language, Levels>;

export type GameLevels = Record<Game, LanguageLevels>;
