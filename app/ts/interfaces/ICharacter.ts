import { IImageAsset } from './IImageAsset';
import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';

export interface ICharacter extends IImageAsset {
    name: Record<Language, string>;
    gender: Gender;
}
