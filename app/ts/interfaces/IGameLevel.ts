import { IAccessOptions } from './IAccessOptions';

export type Stars = 0 | 1 | 2 | 3;

export interface IGameLevel extends IAccessOptions {
    level: number;
    stars: Stars;
}
