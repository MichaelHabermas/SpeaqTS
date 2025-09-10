import { Gender } from '@/src/ts/enums/Gender';
import { Language } from '@/src/ts/enums/Language';
import { LanguageLearningType } from '@/src/ts/types';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';

type PollyGenderVoiceMap = Record<Gender, PollyVoice>;
type PollyLanguageVoiceMap = Record<LanguageLearningType, PollyGenderVoiceMap>;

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
};
