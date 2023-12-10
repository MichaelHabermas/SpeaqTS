import { TranslationCodes } from './locales';
import { Language } from '../../ts/enums/Language';

export const translationMap: Record<Language, TranslationCodes> = {
    [Language.English]: 'en',
    [Language.Spanish]: 'es',
    [Language.German]: 'de',
    [Language.French]: 'fr',
    [Language.Italian]: 'it',
    [Language.Russian]: 'ru',
    // [Language.Korean]: 'ko',
    // [Language.Mandarin]: 'cn',
};
