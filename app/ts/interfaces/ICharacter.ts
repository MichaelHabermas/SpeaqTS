import { IImageAsset } from './IImageAsset';
import { PollyVoice } from '../../utils/polly/PollyVoice';
import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';
import { LanguageMap } from '../types';

export type CharacterVoice = Record<Language, PollyVoice>

export interface ICharacter extends IImageAsset {
    readonly name: LanguageMap;
    readonly gender: Gender;
    readonly voice: CharacterVoice;
}
