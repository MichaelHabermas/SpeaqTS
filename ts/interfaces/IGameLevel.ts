import { Game } from '../enums/Game';
import { IAccessStatus } from './IAccessStatus';

export type Stars = 0 | 1 | 2 | 3;

export const isStar = (starVal: number | Stars): starVal is Stars => {
    return starVal === 0 || starVal === 1 || starVal === 2 || starVal === 3;
};

export interface IGameLevel extends IAccessStatus {
    level: string;
    stars: Stars;
}

export type GamesLevels = Record<Game, IGameLevel[]>;
