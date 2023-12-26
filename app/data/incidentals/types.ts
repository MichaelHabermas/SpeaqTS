import { Gender } from '../../ts/enums/Gender';
import { LanguageLearningOptionsType } from '../../utils/constants';

export enum GenderTarget {
    User = 'USER',
    Self = 'SELF',
}

export enum IncidentalCategory {
    General = 'GENERAL',
    TimeOfDay = 'TIME_OF_DAY',
    Gender = 'GENDER',
}

// TODO: Find a way to check the internal clock, and use these when appropriate
export enum TimeOfDay {
    Morning = 'MORNING', // Between < 4AM and 10AM
    Day = 'DAY', // Between < 10AM and 5PM
    Evening = 'EVENING', // Between < 5PM and 4AM
}

type IncidentalGroup = Record<LanguageLearningOptionsType, string[]>;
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
