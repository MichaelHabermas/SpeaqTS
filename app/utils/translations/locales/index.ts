import { cn } from './cn';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ko } from './ko';
import { ru } from './ru';

export type TranslationCodes = 'en' | 'es' | 'de' | 'fr' | 'it' | 'ru' | 'ko' | 'cn';

// TODO: find a way to type this any
export const translationCodes: Record<TranslationCodes, any> = {
    de,
    en,
    es,
    fr,
    it,
    ru,
    ko,
    cn,
} as const;
