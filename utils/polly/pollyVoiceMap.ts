import { Gender } from '@/ts/enums/Gender';
import { Language } from '@/ts/enums/Language';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { PollyVoice } from '@/utils/polly/PollyVoice';

type PollyGenderVoiceMap = Record<Gender, PollyVoice>;
type PollyLanguageVoiceMap = Record<LanguageLearningOptionsType, PollyGenderVoiceMap>;

export const pollyVoiceMap: PollyLanguageVoiceMap = {
    [Language.English]: {
        [Gender.Female]: PollyVoice.Joanna,
        [Gender.Male]: PollyVoice.Stephen,
    },
    [Language.French]: {
        [Gender.Female]: PollyVoice.Lea,
        [Gender.Male]: PollyVoice.Remi,
    },
    [Language.German]: {
        [Gender.Female]: PollyVoice.Vicki,
        [Gender.Male]: PollyVoice.Daniel,
    },
    [Language.Italian]: {
        [Gender.Female]: PollyVoice.Bianca,
        [Gender.Male]: PollyVoice.Adriano,
    },
    [Language.Russian]: {
        [Gender.Female]: PollyVoice.Tatyana,
        [Gender.Male]: PollyVoice.Maxim,
    },
    [Language.Spanish]: {
        [Gender.Female]: PollyVoice.Mia,
        [Gender.Male]: PollyVoice.Andres,
    },
    // [Language.Korean]: { // Only has 1 voice atm, F
    //     [Gender.Female]: PollyVoice.Seoyeon,
    //     [Gender.Male]: PollyVoice.Seoyeon,
    // },
    // [Language.Mandarin]: { // Only has 1 voice atm, F
    //     [Gender.Female]: PollyVoice.Zhiyu,
    //     [Gender.Male]: PollyVoice.Zhiyu,
    // },
};
