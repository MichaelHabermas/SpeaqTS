import { IImageAsset } from './IImageAsset';
import { CardLanguageMap } from '../types';
import { GenderType } from '../enums/GenderType';

export interface ICard extends IImageAsset {
    readonly languages: CardLanguageMap;
}

export interface IGameCard extends IImageAsset {
    isFlipped: boolean;
    cardText: string;
    gender: GenderType;
}
