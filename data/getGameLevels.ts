import { Game } from '@/ts/enums/Game';
import { memory_levels } from './memory_levels';
import { go_fish_levels } from './go_fish_levels';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { Levels } from '@/ts/types';

// TODO, fix return type
export const getGameLevels = (game: Game, language: LanguageLearningOptionsType): Levels => {
    switch (game) {
        case Game.MatchAndMemory:
            return memory_levels[language];
        case Game.GoFish:
            return go_fish_levels[language];
        default:
            throw new Error(`Game ${game} not found.`);
    }
};
