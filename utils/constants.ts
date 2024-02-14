import { Dimensions } from 'react-native';

import { Language } from '../ts/enums/Language';

export const INIT_STREAK = 12;
export const CHALLENGE_LEVEL_MULTIPLE = 5;
export const LEVEL_MIN = 1;
export const CHOOSE_OPTION_TRANSLATION_KEY = 'choose';
export const WINDOW = Dimensions.get('window');
export const WINDOW_WIDTH = WINDOW.width;
export const WINDOW_HEIGHT = WINDOW.height;

const isValidPercentValue = (val: number): boolean => {
    return val > 0 || val <= 100;
};

export const responsiveHeight = (percentage: number): number => {
    if (isValidPercentValue(percentage)) {
        return (percentage / 100) * WINDOW_HEIGHT;
    }
    throw new Error('Invalid Percentage input.');
};

export const responsiveWidth = (percentage: number): number => {
    if (isValidPercentValue(percentage)) {
        return (percentage / 100) * WINDOW_WIDTH;
    }
    throw new Error('Invalid Percentage input.');
};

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
