import { Deck } from '@/ts/enums/Deck';
import { IGameOption } from '@/ts/interfaces/IGameOption';

const deckOptionsArray: Deck[] = Object.values(Deck);
const lockedDecks: Deck[] = [Deck.Feelings1]; // TODO: mess with this later

export const createDeckOptions = (): IGameOption<Deck>[] => {
    return deckOptionsArray.map((deckOption) => ({
        name: deckOption,
        unlocked: !lockedDecks.includes(deckOption),
        completed: false,
    }));
};
