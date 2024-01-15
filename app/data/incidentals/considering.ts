import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const GENERAL_CONSIDERING: GeneralIncidentals = {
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

const GENDERED_CONSIDERING: GenderedIncidentals = {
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

const TIME_OF_DAY_CONSIDERING: TimeOfDayIncidentals = {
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

export const considering: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_CONSIDERING,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_CONSIDERING,
    [IncidentalCategory.Gender]: GENDERED_CONSIDERING,
} as const;
