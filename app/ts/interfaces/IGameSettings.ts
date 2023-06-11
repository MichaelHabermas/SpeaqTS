import { DeckName } from '../enums/DeckName';
import { Games } from '../enums/Games';

export interface IGameSettings {
    currentGame: Games;
    currentLevel: number | null;
    currentDeckName: DeckName | null;
}
