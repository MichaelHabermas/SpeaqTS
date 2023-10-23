import { IAccessOptions } from './IAccessOptions';
import { Deck } from '../enums/Deck';

export interface IGameDeck extends IAccessOptions {
    name: Deck;
}
