import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { ISentenceParts } from '@/ts/interfaces/ISentenceParts';

export interface IMatchAndMemoryContext {
  handleCardTap: (cardText: string) => void;
  request: ISentenceParts;
  speaker: ICharacter;
  streak: number;
  currCardToChoose: IGameCard | undefined;
  isClosersOpen: boolean;
}
