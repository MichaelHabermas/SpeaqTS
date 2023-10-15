import { IAccessOptions } from './IAccessOptions';
import { ICard } from './ICard';

export interface IDeckSettings extends IAccessOptions {
    deck: ICard[];
}
