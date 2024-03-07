import { CHOOSE_OPTION_TRANSLATION_KEY, LanguageLearningOptionsType } from './constants';
import { Language } from '../ts/enums/Language';

type LanguageMap<T extends string> = Record<T | typeof CHOOSE_OPTION_TRANSLATION_KEY, string>;

export const languageLearningNamesMap: LanguageMap<LanguageLearningOptionsType> = {
    [CHOOSE_OPTION_TRANSLATION_KEY]: CHOOSE_OPTION_TRANSLATION_KEY,
    [Language.English]: 'English',
    [Language.Spanish]: 'Español',
    [Language.French]: 'Français',
    [Language.Italian]: 'Italiano',
    [Language.German]: 'Deutsch',
    [Language.Russian]: 'Русский',
};

export const appLanguageNamesMap: LanguageMap<Language> = {
    ...languageLearningNamesMap,
    [Language.Korean]: '한국어',
    [Language.Mandarin]: '中文',
};
