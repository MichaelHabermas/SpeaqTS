import { IGameCard } from '@/ts/interfaces/ICard';
import { IGameCharacter } from '@/ts/interfaces/ICharacter';

export interface IGoFishNpcProps {
  hand: IGameCard[];
  score: number;
  char: IGameCharacter;
  onPress: () => void;
}

export type Player = 0 | 1 | 2 | 3;
export type Hands = Record<Player, IGameCard[]>;
export type Scores = Record<Player, number>;
