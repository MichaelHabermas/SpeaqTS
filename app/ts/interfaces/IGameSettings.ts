import { DeckName } from '../enums/DeckName';
import { Games } from '../enums/Games';

export interface IGameSettings {
    currentGame: Games;
    currentLevel: number;
    currentDeckName: DeckName | null;
}
