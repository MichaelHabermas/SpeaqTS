import { CHALLENGE_LEVEL_MULTIPLE } from './constants';

export const getIsChallengeLevel = (lvl: number | null, isSandBoxLevel: boolean): boolean => isSandBoxLevel || (!!lvl && lvl % CHALLENGE_LEVEL_MULTIPLE === 0);
