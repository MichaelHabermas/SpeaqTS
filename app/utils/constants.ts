import { Dimensions } from 'react-native';

import { Language } from '../ts/enums/Language';

export const INIT_STREAK = 12;
export const FULL_DECK_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
export const CHALLENGE_LEVEL_MULTIPLE = 5;
export const LEVEL_MIN = 1;
export const CHOOSE_OPTION = 'Choose';
export const WINDOW = Dimensions.get('window');
export const WINDOW_WIDTH = WINDOW.width;
export const WINDOW_HEIGHT = WINDOW.height;

export const scrollOptions1: Language[] = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
];

export const scrollOptions2: Language[] | string[] = [CHOOSE_OPTION, ...scrollOptions1];
