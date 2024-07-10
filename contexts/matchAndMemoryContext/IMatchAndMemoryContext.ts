import { IGameCard } from '@/ts/interfaces/ICard';
import { IGameCharacter } from '@/ts/interfaces/ICharacter';
import { ISentenceParts } from '@/ts/interfaces/ISentenceParts';

export interface IMatchAndMemoryContext {
  handleCardTap: (cardText: string) => void;
  request: ISentenceParts;
  speaker: IGameCharacter;
  streak: number;
  currCardToChoose: IGameCard | undefined;
  isClosersOpen: boolean;
}
