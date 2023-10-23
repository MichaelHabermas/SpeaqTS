import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';

export interface IGameSettings {
    currentGame: Game;
    currentLevelNumber: number | null;
    currentDeckName: Deck | null;
}
