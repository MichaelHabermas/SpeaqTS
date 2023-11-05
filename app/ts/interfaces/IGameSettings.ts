import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';

export interface IGameSettings {
    currentGame: Game;
    currentLevel: number | null;
    currentDeckName: Deck | null;
}
