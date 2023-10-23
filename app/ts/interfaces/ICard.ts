import { IImageAsset } from './IImageAsset';
import { LanguageMap } from '../types';

export interface ICard extends IImageAsset {
    isFlipped: boolean; // TODO: this prob shouldn't be HERE
    readonly languages: LanguageMap;
}
