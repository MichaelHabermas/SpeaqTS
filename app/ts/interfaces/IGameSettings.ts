import { DeckName } from '../enums/DeckName';
import { Game } from '../enums/Game';

export interface IGameSettings {
    currentGame: Game;
    currentLevelNumber: number | null;
    currentDeckName: DeckName | null;
}
