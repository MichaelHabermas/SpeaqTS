import { IAccessOptions } from './IAccessOptions';

export interface IGameLevel extends IAccessOptions {
    level: number;
    stars: 0 | 1 | 2 | 3;
}
