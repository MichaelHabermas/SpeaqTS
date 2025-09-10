import { IGameCard } from '@/src/ts/interfaces/ICard';
import { IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { ISentenceParts } from '@/src/ts/interfaces/ISentenceParts';

export interface IMatchAndMemoryContext {
  handleCardTap: (cardText: string) => void;
  request: ISentenceParts;
  speaker: IGameCharacter;
  streak: number;
  currCardToChoose: IGameCard | undefined;
  isClosersOpen: boolean;
}
