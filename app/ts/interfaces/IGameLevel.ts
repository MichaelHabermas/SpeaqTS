import { IAccessStatus } from './IAccessStatus';

export type Stars = 0 | 1 | 2 | 3;

export interface IGameLevel extends IAccessStatus {
    level: string;
    stars: Stars;
}
