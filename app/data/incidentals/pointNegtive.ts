import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const GENERAL_POINT_NEGATIVES: GeneralIncidentals = {
    '1': {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    '2': {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    '3': {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    '4': {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
} as const;

const GENDERED_POINT_NEGATIVES: GenderedIncidentals = {
    [GenderTarget.User]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
    [GenderTarget.Self]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
} as const;

const TIME_OF_DAY_POINT_NEGATIVES: TimeOfDayIncidentals = {
    [TimeOfDay.Morning]: {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    [TimeOfDay.Day]: {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    [TimeOfDay.Evening]: {
        [Language.English]: [],
        [Language.Spanish]: [],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: [],
        [Language.Russian]: [],
    },
} as const;

export const pointNegatives: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_POINT_NEGATIVES,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_POINT_NEGATIVES,
    [IncidentalCategory.Gender]: GENDERED_POINT_NEGATIVES,
} as const;
