import { decks } from '@/data/decks';
import { Deck } from '@/ts/enums/Deck';
import { IGameCard } from '@/ts/interfaces/ICard';
import { LanguageLearningOptionsType } from '../constants';

export const getRandomIdx = (length: number): number => Math.floor(Math.random() * length);

export const getRandomArrayElement = <T>(arr: T[]): T => {
    if (!arr.length) {
        throw new Error('Array for random element must have length.');
    }

    const randomIndex: number = getRandomIdx(arr.length);
    return arr[randomIndex];
};

const shuffler = <T>(arr: T[]): T[] => {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = getRandomIdx(i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

export const deckShuffle = (deck: IGameCard[]): IGameCard[] => {
    const newDeck: IGameCard[] = deck.map((card) => ({ ...card, isFlipped: false }));
    return shuffler(newDeck);
};

export const createGameDeck = (deckName: Deck, languageToLearn: LanguageLearningOptionsType): IGameCard[] => {
    const deck: IGameCard[] = decks[deckName].map(({ id, image, languages }) => ({
        id,
        image,
        cardText: languages[languageToLearn].text,
        gender: languages[languageToLearn].gender,
        isFlipped: false,
    }));

    return deckShuffle(deck);
};

// TODO: this will be a function to create a deck of random cards from...(selected or random decks?)
// export const selectCardsFromDecks = (language: Language, deck: ICard[], ...args): void => {
//     console.log(deck);
// };
