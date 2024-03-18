import { Dimensions } from 'react-native';

import { Language } from '@/ts/enums/Language';

export const INIT_STREAK = 12;
export const CHALLENGE_LEVEL_MULTIPLE = 5;
export const LEVEL_MIN = 1;
export const CHOOSE_OPTION_TRANSLATION_KEY = 'choose';
export const { width, height } = Dimensions.get('window');
export const WINDOW_WIDTH = width;
export const WINDOW_HEIGHT = height;

export type LanguageLearningOptionsType =
    | Language.English
    | Language.Spanish
    | Language.French
    | Language.German
    | Language.Russian
    | Language.Italian;

export const languageLearningOptions: LanguageLearningOptionsType[] = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
];

export type AppLanguageOptionsType = readonly Language[];

export const appLanguageOptions: AppLanguageOptionsType = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
    Language.Korean,
    Language.Mandarin,
] as const;

export const LanguageLearningScrollOptions = [CHOOSE_OPTION_TRANSLATION_KEY, ...languageLearningOptions] as const;
