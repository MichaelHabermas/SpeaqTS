import { IAccessStatus } from './IAccessStatus';
import { ISentenceParts } from './ISentenceParts';

export interface ILevel extends IAccessStatus {
    sentences: ISentenceParts[];
    stars: 0 | 1 | 2 | 3;
}
