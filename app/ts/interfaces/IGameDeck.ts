import { IAccessOptions } from './IAccessOptions';
import { DeckName } from '../enums/DeckName';

export interface IGameDeck extends IAccessOptions {
    name: DeckName;
}
