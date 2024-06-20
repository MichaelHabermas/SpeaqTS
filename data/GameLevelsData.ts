import { Game } from '@/ts/enums/Game';
import { memory_levels } from './memory_levels';
import { go_fish_levels } from './go_fish_levels';

export const GameLevelsData = {
    [Game.MatchAndMemory]: memory_levels,
    [Game.GoFish]: go_fish_levels,
} as const;
