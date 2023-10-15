import { IImageAsset } from './IImageAsset';
import { LanguageMap } from '../types';

export interface ICard extends IImageAsset {
    isFlipped: boolean;
    readonly languages: LanguageMap;
}
