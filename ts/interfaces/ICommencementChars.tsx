import { ICharacter } from './ICharacter';

export interface ICommencementChar {
    char: ICharacter;
    text: string;
}

export interface ICommencementChars {
    first: ICommencementChar;
    second: ICommencementChar;
}
