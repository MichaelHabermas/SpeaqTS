import { type IGameCard } from '@/ts/interfaces/ICard';
import { type Stars } from '@/ts/interfaces/IGameLevel';
import { type Dispatch, type SetStateAction } from 'react';

export interface IGameContext {
  currentDeck: IGameCard[];
  handleGameOver: (stars: Stars) => void;
  updateStars: (setState: Dispatch<SetStateAction<number>>) => void;
  setHelpClicks: Dispatch<SetStateAction<number>>;
  speechCount: number;
  /** Number of times the speech bubble has been triggered. */
  setSpeechCount: (count: 0 | 3 | 2 | 1) => void;
  shuffleCurrentDeck: (deck: IGameCard[]) => void;
  isChallengeLevel: boolean;
  setWrongChoiceClicks: Dispatch<SetStateAction<number>>;
  endCurrentGamePlay: () => void;
}
