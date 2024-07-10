import { Hands, Scores } from '@/components/game/GoFish/types';
import { IGameCard } from '@/ts/interfaces/ICard';
import { IGameCharacter } from '@/ts/interfaces/ICharacter';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';

export interface IGoFishContext {
  npcs: IGameCharacter[];
  hands: Hands;
  scores: Scores;
  handlePlayerChoice: (player: 1 | 2 | 3) => void;
  chosenCard: IGameCard | null;
  setChosenCard: (card: IGameCard) => void;
  isClosersOpen: boolean;
  isSpeechOpen: boolean;
  /** first: Requester; second: Responder */
  speechChars: ICommencementChars | null;
  currPlayerTurn: 0 | 1 | 2 | 3;
  handleEndTurn: () => void;
}
