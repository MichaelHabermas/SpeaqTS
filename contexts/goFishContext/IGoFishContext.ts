import { Hands, Scores } from '@/components/game/GoFish/types';
import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';

export interface IGoFishContext {
  npcs: ICharacter[];
  hands: Hands;
  scores: Scores;
  handlePlayerChoice: (player: 1 | 2 | 3) => void;
  chosenPlayerCard: IGameCard | null;
  handlePlayerCardChoice: (card: IGameCard) => void;
  isClosersOpen: boolean;
}
