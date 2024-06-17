import { Game } from '@/ts/enums/Game';
import { IGameOption } from '@/ts/interfaces/IGameOption';

const gameOptions: Game[] = Object.values(Game);
const lockedGames: Game[] = [];

export const createGameOptions = (): IGameOption<Game>[] =>
    gameOptions.map((gameOption) => ({
        name: gameOption,
        unlocked: !lockedGames.includes(gameOption),
        completed: false,
    }));
