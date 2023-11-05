import { IImageAsset } from './IImageAsset';
import { LanguageMap } from '../types';

export interface ICard extends IImageAsset {
    readonly languages: LanguageMap;
}

export interface IGameCard extends IImageAsset {
    isFlipped: boolean;
    cardText: string;
}
