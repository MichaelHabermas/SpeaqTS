import { ImageSourcePropType } from 'react-native';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { Gender } from '../enums/Gender';
import { LanguageMap } from '../types';

export type CharacterVoice = Record<LanguageLearningOptionsType, PollyVoice>;

export interface ICharacter {
    readonly id: string;
    readonly name: LanguageMap;
    readonly gender: Gender;
    readonly charVoice: CharacterVoice;
    bubble: ImageSourcePropType;
    icon: ImageSourcePropType;
}
