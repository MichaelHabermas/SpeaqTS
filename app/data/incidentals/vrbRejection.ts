import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const GENERAL_VRB_REJECTION: GeneralIncidentals = {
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

const GENDERED_VRB_REJECTION: GenderedIncidentals = {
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

const TIME_OF_DAY_VRB_REJECTION: TimeOfDayIncidentals = {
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

export const vrbRejection: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_VRB_REJECTION,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_VRB_REJECTION,
    [IncidentalCategory.Gender]: GENDERED_VRB_REJECTION,
} as const;
