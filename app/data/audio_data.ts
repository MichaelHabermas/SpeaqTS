// import * as ENGLISH from './ENGLISH.json';
// import * as FRENCH from './FRENCH.json';
// import * as GERMAN from './GERMAN.json';
// import * as ITALIAN from './ITALIAN.json';
// import * as RUSSIAN from './RUSSIAN.json';
import { Language } from '../ts/enums/Language';

const GERMAN = require('./GERMAN.json');
const RUSSIAN = require('./RUSSIAN.json');
// import * as SPANISH from './SPANISH.json';

export const getAudioData = (lang: Language | null): Record<string, any> => {
    switch (lang) {
        // case Language.English:
        //     return ENGLISH;
        // case Language.Spanish:
        //     return SPANISH;
        // case Language.French:
        //     return FRENCH;
        // case Language.Italian:
        //     return ITALIAN;
        case Language.German:
            return GERMAN;
        case Language.Russian:
            return RUSSIAN;
        default:
            return RUSSIAN;
    }
};
