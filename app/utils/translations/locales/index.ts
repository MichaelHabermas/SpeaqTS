import { cn } from './cn';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ko } from './ko';
import { ru } from './ru';
import { TranslationType } from '../useTranslations';

export type TranslationCodes = 'en' | 'es' | 'de' | 'fr' | 'it' | 'ru' | 'ko' | 'cn';

export const translationCodes: Record<TranslationCodes, TranslationType> = {
    de,
    en,
    es,
    fr,
    it,
    ru,
    ko,
    cn,
};
