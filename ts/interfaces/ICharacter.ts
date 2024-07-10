import { ImageSourcePropType } from 'react-native';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { Gender } from '../enums/Gender';
import { LanguageMap } from '../types';

export type CharacterVoice = Record<LanguageLearningOptionsType, PollyVoice>;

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
