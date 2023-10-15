import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ru } from './ru';

export type TranslationCodes = 'en' | 'es' | 'de' | 'fr' | 'it' | 'ru';

export const translationCodes: Record<TranslationCodes, any> = {
    de,
    en,
    es,
    fr,
    it,
    ru,
} as const;
