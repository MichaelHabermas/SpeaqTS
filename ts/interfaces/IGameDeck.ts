import { IAccessStatus } from './IAccessStatus';
import { Deck } from '../enums/Deck';

export interface IGameDeck extends IAccessStatus {
    name: Deck;
}
