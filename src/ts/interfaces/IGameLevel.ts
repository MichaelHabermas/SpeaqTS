import { Deck } from '../enums/Deck';
import { Game } from '../enums/Game';
import { type IAccessStatus } from './IAccessStatus';

export type Stars = 0 | 1 | 2 | 3;

export const isStar = (starVal: number | Stars): starVal is Stars => {
  return starVal === 0 || starVal === 1 || starVal === 2 || starVal === 3;
};

export interface IGameLevel extends IAccessStatus {
  level: string;
  stars: Stars;
}

export type DeckLevels = Record<Deck, IGameLevel[]>;
export type GamesLevels = Record<Game, DeckLevels>;

export const defaultDeckLevels: DeckLevels = {
  [Deck.Animals1]: [],
  [Deck.Feelings1]: [],
  [Deck.Food1]: [],
  [Deck.Numbers1]: [],
  [Deck.Numbers2]: [],
  [Deck.Numbers3]: [],
  [Deck.Prepositions1]: [],
  [Deck.ShapesAndColors1]: [],
} as const;

export const defaultGameLevels: GamesLevels = {
  [Game.MatchAndMemory]: defaultDeckLevels,
  [Game.GoFish]: defaultDeckLevels,
} as const;
