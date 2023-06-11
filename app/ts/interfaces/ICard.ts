import { IImageAsset } from './IImageAsset';
import { Language } from '../enums/Language';

export interface ICard extends IImageAsset {
    isFlipped: boolean;
    languages: Record<Language, string>;
}
