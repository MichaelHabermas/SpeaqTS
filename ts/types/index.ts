import { LanguageLearningOptionsType } from '@/utils/constants';
import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { ICard } from '../interfaces/ICard';
import { ISentenceParts } from '../interfaces/ISentenceParts';
import { GenderType } from '../enums/GenderType';

export type Decks = Record<Deck, ICard[]>;

interface IGameCardData {
  text: string;
  gender: GenderType;
}

export type CardLanguageMap = Record<LanguageLearningOptionsType, IGameCardData>;

export type LanguageMap = Record<LanguageLearningOptionsType, string>;

export type Levels = Record<string, ISentenceParts[]>;

export type LanguageLevels = Record<LanguageLearningOptionsType, { levels: Levels }>;

export type GameLevels = Record<Game, LanguageLevels>;
