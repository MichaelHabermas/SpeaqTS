import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { IAccessStatus } from './IAccessStatus';

export interface IGameOption<T extends Deck | Game> extends IAccessStatus {
    name: T;
}
