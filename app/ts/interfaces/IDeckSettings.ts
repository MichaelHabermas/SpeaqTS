import { IAccessStatus } from './IAccessStatus';
import { ICard } from './ICard';

export interface IDeckSettings extends IAccessStatus {
    deck: ICard[];
}
