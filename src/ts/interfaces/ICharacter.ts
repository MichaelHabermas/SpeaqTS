import { ImageSourcePropType } from 'react-native';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';
import { Gender } from '../enums/Gender';
import { LanguageLearningType, LanguageMap } from '../types';

export type CharacterVoice = Record<LanguageLearningType, PollyVoice>;

export interface IGameCharacter {
  readonly id: string;
  readonly name: string;
  readonly gender: Gender;
  readonly charVoice: PollyVoice;
  bubble: ImageSourcePropType;
  icon: ImageSourcePropType;
}

export interface ICharacter extends Omit<IGameCharacter, 'name' | 'charVoice'> {
  readonly name: LanguageMap;
  readonly charVoice: CharacterVoice;
}
