import { IAccessStatus } from './IAccessStatus';
import { ISentenceParts } from './ISentenceParts';

export interface ILevelParts extends IAccessStatus {
    sentences: ISentenceParts[];
}
