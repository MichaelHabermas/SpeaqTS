import { ICard, Language } from './contexts/appContext/IAppContext';

// TODO: fix the prettier for imports (spaces by curly braces)

const getRandomIdx = (length: number): number => Math.floor(Math.random() * length);

const shuffler = (deck: ICard[]): ICard[] => {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
};

const deckShuffle = (deck: ICard[]): ICard[] => {
    const newDeck = deck.map((card) => {
        card.isFlipped = false;
        return card;
    });
    return shuffler(newDeck);
};

/**
 * TODO: this will be a function to create a deck of random cards from...(selected or random decks?)
 **/
const selectCardsFromDecks = (language: Language, deck: ICard[], ...args) => {
    console.log(deck);
};

export { deckShuffle, getRandomIdx, selectCardsFromDecks };
