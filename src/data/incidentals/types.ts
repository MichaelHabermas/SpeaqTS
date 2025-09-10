import { Gender } from '@/src/ts/enums/Gender';
import { LanguageLearningType } from '@/src/ts/types';
import { TimeOfDay } from '@/src/utils/getTimeOfDay';

export enum GenderTarget {
  Other = 'OTHER',
  Self = 'SELF',
}

export enum IncidentalCategory {
  General = 'GENERAL',
  TimeOfDay = 'TIME_OF_DAY',
  Gender = 'GENDER',
}

type IncidentalGroup = Record<LanguageLearningType, string[]>;

type GenericIncidentals<T extends string> = Record<T, IncidentalGroup>;

export type TimeOfDayIncidentals = GenericIncidentals<TimeOfDay>;
export type GenderedIncidentals = Record<GenderTarget, GenericIncidentals<Gender>>;
/** Each key is a group for 5 levels. Ex: Game levels one through five uses the first set */
export type GeneralIncidentals = GenericIncidentals<string>;

export interface IIncidentals {
  [IncidentalCategory.General]: GeneralIncidentals;
  [IncidentalCategory.TimeOfDay]: TimeOfDayIncidentals;
  [IncidentalCategory.Gender]: GenderedIncidentals;
}
