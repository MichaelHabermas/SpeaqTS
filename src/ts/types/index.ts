import { CHOOSE_OPTION_TRANSLATION_KEY, LanguageLearningOptionsType } from '@/src/utils/constants';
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

export type LanguageLearningType = Exclude<LanguageLearningOptionsType, typeof CHOOSE_OPTION_TRANSLATION_KEY>;

export type CardLanguageMap = Record<LanguageLearningType, IGameCardData>;

export type LanguageMap = Record<LanguageLearningType, string>;

export type Levels = Record<string, ISentenceParts[]>;

export type LanguageLevels = Record<LanguageLearningType, { levels: Levels }>;

export type GameLevels = Record<Game, LanguageLevels>;
