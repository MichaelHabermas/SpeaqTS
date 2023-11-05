import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { Language } from '../enums/Language';
import { ICard } from '../interfaces/ICard';
import { ISentenceParts } from '../interfaces/ISentenceParts';

export type Decks = Record<Deck, ICard[]>;

export type LanguageMap = Record<Language, string>;

export type Levels = Record<string, ISentenceParts[]>;

export type LanguageLevels = Record<Language, Levels>;

export type GameLevels = Record<Game, LanguageLevels>;
