import { IGameOptionsConfig } from './IGameOptionsConfig';
import { DeckName } from '../enums/DeckName';

export interface IGameDeck extends IGameOptionsConfig {
    name: DeckName;
}
