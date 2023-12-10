import { LanguageLearningOptionsType } from '../../utils/constants';
import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { ICard } from '../interfaces/ICard';
import { ISentenceParts } from '../interfaces/ISentenceParts';

export type Decks = Record<Deck, ICard[]>;

export type LanguageMap = Record<LanguageLearningOptionsType, string>;

export type Levels = Record<string, ISentenceParts[]>;

export type LanguageLevels = Record<LanguageLearningOptionsType, Levels>;

export type GameLevels = Record<Game, LanguageLevels>;
