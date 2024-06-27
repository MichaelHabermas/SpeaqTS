import { IGameCard } from '@/ts/interfaces/ICard';

export interface IGoFishBasePlayerProps {
  hand: IGameCard[];
  score: number;
}

export interface IGoFishNpcProps extends IGoFishBasePlayerProps {
  onPress: () => void;
}
