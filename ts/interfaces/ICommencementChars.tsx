import { IGameCharacter } from './ICharacter';

export interface ICommencementChar {
  char: IGameCharacter;
  text: string;
}

export interface ICommencementChars {
  first: ICommencementChar;
  second: ICommencementChar;
}
