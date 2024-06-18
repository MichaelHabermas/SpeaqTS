import { Language } from '@/ts/enums/Language';
import { englishGFLevels } from './english';
import { LanguageLearningOptionsType } from '@/utils/constants';

export const go_fish_levels: Record<LanguageLearningOptionsType, any> = {
    [Language.English]: englishGFLevels,
    [Language.Spanish]: englishGFLevels,
    [Language.French]: englishGFLevels,
    [Language.German]: englishGFLevels,
    [Language.Russian]: englishGFLevels,
    [Language.Italian]: englishGFLevels,
};
