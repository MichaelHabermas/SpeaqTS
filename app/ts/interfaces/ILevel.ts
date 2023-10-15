import { IAccessStatus } from './IAccessStatus';
import { ISentenceParts } from './ISentenceParts';

// TODO: I think IAccessStatus can be removed
export interface ILevel extends IAccessStatus {
    readonly sentences: ISentenceParts[];
}
