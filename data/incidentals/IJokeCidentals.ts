import { GenderTarget, IncidentalCategory } from './types';
import { Gender } from '@/ts/enums/Gender';
import { LanguageLearningType } from '@/ts/types';
import { TimeOfDay } from '@/utils/getTimeOfDay';

export interface IJoke {
  setup: string;
  punchline: string;
}

export type Jokes = Record<LanguageLearningType, IJoke[]>;
export type GenericJoke<T extends string> = Record<T, Jokes>;
export type TimeOfDayJokes = GenericJoke<TimeOfDay>;
export type GenderedJokes = Record<GenderTarget, GenericJoke<Gender>>;

export interface IJokeCidentals {
  [IncidentalCategory.General]: Jokes;
  [IncidentalCategory.TimeOfDay]: TimeOfDayJokes;
  [IncidentalCategory.Gender]: GenderedJokes;
}
