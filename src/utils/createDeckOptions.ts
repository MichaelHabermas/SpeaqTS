import { Deck } from '@/src/ts/enums/Deck';
import { IGameOption } from '@/src/ts/interfaces/IGameOption';
import { isDevMode } from './devMode';

const deckOptionsArray: Deck[] = Object.values(Deck);
// for production, once deck unlock functionality is implemented
const initialLockedProdDecks: Deck[] = [Deck.Feelings1, Deck.Animals1, Deck.Food1, Deck.Numbers2, Deck.Numbers3, Deck.Prepositions1, Deck.ShapesAndColors1];
export const initialLockedDecks = isDevMode ? [] : initialLockedProdDecks;

export const createDeckOptions = (): IGameOption<Deck>[] => {
  return deckOptionsArray.map((deckOption) => ({
    name: deckOption,
    // unlocked: !lockedDecks.includes(deckOption),
    unlocked: !initialLockedDecks.includes(deckOption),
  }));
};
