import { DeckName } from '../enums/DeckName';
import { Game } from '../enums/Game';

export interface IGameSettings {
    currentGame: Game;
    currentLevel: number | null;
    currentDeckName: DeckName | null;
}
