import { GenderedJokes, IJokeCidentals, Jokes, TimeOfDayJokes } from './IJokeCidentals';
import { GenderTarget, IncidentalCategory } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const a = [];
//  'Je vais en profiter pour faire une mise à jour si il est pas là.',

// [,{ setup: '', punchline: '' }],
const GENERAL_CONSIDERING: Jokes = {
    [Language.English]: [
        { setup: 'What did one banana say to the other banana?', punchline: "Nothing. It's a banana." },
        { setup: "What's Beethoven's favorite fruit?", punchline: 'BA - Na - Na - NAAAAAA!' },
    ],
    [Language.Spanish]: [],
    [Language.French]: [],
    [Language.Italian]: [],
    [Language.German]: [],
    [Language.Russian]: [],
} as const;

const GENDERED_CONSIDERING: GenderedJokes = {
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

const TIME_OF_DAY_CONSIDERING: TimeOfDayJokes = {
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

export const jokes: IJokeCidentals = {
    [IncidentalCategory.General]: GENERAL_CONSIDERING,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_CONSIDERING,
    [IncidentalCategory.Gender]: GENDERED_CONSIDERING,
} as const;
