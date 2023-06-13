import { IImageAsset } from './IImageAsset';
import { PollyVoice } from '../../utils/audioLogic/PollyVoice';
import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';
import { LanguageMap } from '../types';

export type CharacterVoice = Record<Language, PollyVoice>

export interface ICharacter extends IImageAsset {
    name: LanguageMap;
    gender: Gender;
    voice: CharacterVoice;
}
