import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';

export interface IGoFishBasePlayerProps {
  hand: IGameCard[];
  score: number;
  char: ICharacter;
}

export interface IGoFishNpcProps extends IGoFishBasePlayerProps {
  onPress: () => void;
}
