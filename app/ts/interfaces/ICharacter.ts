import { IImageAsset } from './IImageAsset';
import { LanguageLearningOptionsType } from '../../utils/constants';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { Gender } from '../enums/Gender';
import { LanguageMap } from '../types';

export type CharacterVoice = Record<LanguageLearningOptionsType, PollyVoice>;

export interface ICharacter extends IImageAsset {
    readonly name: LanguageMap;
    readonly gender: Gender;
    charVoice: CharacterVoice;
}
