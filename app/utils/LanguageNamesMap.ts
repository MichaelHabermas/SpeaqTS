import { CHOOSE_OPTION_TRANSLATION_KEY } from './constants';
import { Language } from '../ts/enums/Language';

export const LanguageNamesMap: Record<Language | typeof CHOOSE_OPTION_TRANSLATION_KEY, string> = {
    [CHOOSE_OPTION_TRANSLATION_KEY]: CHOOSE_OPTION_TRANSLATION_KEY,
    [Language.English]: 'English',
    [Language.Spanish]: 'Español',
    [Language.French]: 'Français',
    [Language.Italian]: 'Italiano',
    [Language.German]: 'Deutsch',
    [Language.Russian]: 'Русский',
    // [Language.Korean]: '한국어',
    // [Language.Mandarin]: '中文',
};
