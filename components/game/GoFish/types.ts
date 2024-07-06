import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';

export interface IGoFishBasePlayerProps {
  hand: IGameCard[];
  score: number;
  char?: ICharacter;
}

export interface IGoFishNpcProps extends IGoFishBasePlayerProps {
  onPress: () => void;
}

export type Player = 0 | 1 | 2 | 3;
export type Hands = Record<Player, IGameCard[]>;
export type Scores = Record<Player, number>;
