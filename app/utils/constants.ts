import { Dimensions } from 'react-native';

import { Language } from '../ts/enums/Language';

export const INIT_STREAK = 12;
export const CHALLENGE_LEVEL_MULTIPLE = 5;
export const LEVEL_MIN = 1;
export const CHOOSE_OPTION_TRANSLATION_KEY = 'choose';
export const WINDOW = Dimensions.get('window');
export const WINDOW_WIDTH = WINDOW.width;
export const WINDOW_HEIGHT = WINDOW.height;

export const languageLearningOptions = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
    // Language.Korean,
    // Language.Mandarin,
] as const;

export const appLanguageOptions = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
] as const;

export const appLanguageScrollOptions = [CHOOSE_OPTION_TRANSLATION_KEY, ...appLanguageOptions] as const;
