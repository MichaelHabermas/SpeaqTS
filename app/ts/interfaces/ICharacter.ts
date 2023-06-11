import { IImageAsset } from './IImageAsset';
import { Gender } from '../enums/Gender';
import { LanguageMap } from '../types';

export interface ICharacter extends IImageAsset {
    name: LanguageMap;
    gender: Gender;
}
