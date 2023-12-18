import { Deck } from '../ts/enums/Deck';
import { IGameDeck } from '../ts/interfaces/IGameDeck';

const deckOptionsArray: Deck[] = Object.values(Deck);
const lockedDecks: Deck[] = [Deck.Feelings1]; // TODO: mess with this later

export const createDeckOptions = (): IGameDeck[] => {
    return deckOptionsArray.map((deckOption) => ({
        name: deckOption,
        unlocked: !lockedDecks.includes(deckOption),
        completed: false,
    }));
};
