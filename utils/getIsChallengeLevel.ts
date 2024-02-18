import { CHALLENGE_LEVEL_MULTIPLE } from './constants';

export const getIsChallengeLevel = (lvl: number | null): boolean => !!lvl && lvl % CHALLENGE_LEVEL_MULTIPLE === 0;
