import { Hands, Scores } from '@/components/game/GoFish/types';
import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';

export interface IGoFishContext {
  npcs: ICharacter[];
  hands: Hands;
  scores: Scores;
  handlePlayerChoice: (player: 1 | 2 | 3) => void;
  chosenCard: IGameCard | null;
  setChosenCard: (card: IGameCard) => void;
  updateTurn: () => void;
  isClosersOpen: boolean;
  isSpeechOpen: boolean;
  setIsSpeechOpen: (isOpen: boolean) => void;
  /** first: Requester; second: Responder */
  speechChars: ICommencementChars | null;
  handleFoundPair: () => void;
  currPlayerTurn: 0 | 1 | 2 | 3;
  handleEndTurn: () => void;
}
