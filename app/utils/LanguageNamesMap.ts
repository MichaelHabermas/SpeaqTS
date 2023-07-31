import { CHOOSE_OPTION } from './constants';
import { Language } from '../ts/enums/Language';

export const LanguageNamesMap: Record<Language | typeof CHOOSE_OPTION, string> = {
    [CHOOSE_OPTION]: CHOOSE_OPTION,
    [Language.English]: 'English',
    [Language.Spanish]: 'Español',
    [Language.French]: 'Français',
    [Language.Italian]: 'Italiano',
    [Language.German]: 'Deutsch',
    [Language.Russian]: 'Русский',
};
