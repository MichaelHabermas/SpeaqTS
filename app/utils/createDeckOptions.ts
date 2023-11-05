import { Deck } from '../ts/enums/Deck';
import { IGameDeck } from '../ts/interfaces/IGameDeck';
import { keysOf } from '../ts/types/PickFromEnum';

export const createDeckOptions = (): IGameDeck[] => {
    const deckOptionsArray = keysOf(Deck);
    const currDeckOptions: IGameDeck[] = [];

    deckOptionsArray.forEach((deckOption) => {
        currDeckOptions.push({
            name: Deck[deckOption],
            unlocked: true, // TODO: mess with this later
            completed: false,
        });
    });

    return currDeckOptions;
};
