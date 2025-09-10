import { LanguageLearningOptionsType } from '../constants';
import { PollyVoice } from './PollyVoice';
import { pollyVoiceMap } from './pollyVoiceMap';
import { Gender } from '@/src/ts/enums/Gender';
import { Language } from '@/src/ts/enums/Language';

export const getPollyVoice = (gender: Gender, language: LanguageLearningOptionsType): PollyVoice => {
  if (language in pollyVoiceMap) {
    return pollyVoiceMap[language as keyof typeof pollyVoiceMap][gender];
  }
  // Fallback to English for unsupported languages
  return pollyVoiceMap[Language.English][gender];
};

export const constructBase64AudioUri = (base64Audio: string): string => `data:audio/mp3;base64,${base64Audio}`;
