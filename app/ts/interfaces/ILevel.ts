import { IAccessStatus } from './IAccessStatus';
import { ISentenceParts } from './ISentenceParts';

export interface ILevel extends IAccessStatus {
    readonly sentences: ISentenceParts[];
    stars: 0 | 1 | 2 | 3;
}
