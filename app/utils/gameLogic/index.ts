import { languageLevels } from '../../data/base_data';
import { DeckName } from '../../ts/enums/DeckName';
import { Language } from '../../ts/enums/Language';
import { ICard } from '../../ts/interfaces/ICard';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { Level } from '../../ts/types';

export const getRandomIdx = (length: number): number => Math.floor(Math.random() * length);

export const shuffler = (deck: ICard[]): ICard[] => {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
};

export const deckShuffle = (deck: ICard[]): ICard[] => {
    const newDeck = deck.map((card) => {
        card.isFlipped = false;
        return card;
    });
    return shuffler(newDeck);
};

/**
 * TODO: this will be a function to create a deck of random cards from...(selected or random decks?)
 **/
export const selectCardsFromDecks = (language: Language, deck: ICard[], ...args): void => {
    console.log(deck);
};

export const createDeckOptions = (): IGameDeck[] => {
    const deckOptionsArray: string[] = Object.keys(DeckName);
    const currDeckOptions: IGameDeck[] = [];
    
    deckOptionsArray.forEach((deckOption) => {
        currDeckOptions.push({
            name: DeckName[deckOption],
            unlocked: true,
            completed: false,
            isSelected: false,
        });
    });
    return currDeckOptions;
};

export const createLevelOptions = (languageToLearn: Language | null): IGameLevel[] => {
    if (!languageToLearn) {
        return [];
    }

    const currLevelOptions: IGameLevel[] = [];
    const languageLevel: Level = languageLevels[languageToLearn];
    const levelOptionsArray: string[] = Object.keys(languageLevel);

    levelOptionsArray.forEach((level) => {
        currLevelOptions.push({
            level: Number(level),
            unlocked: true,
            completed: false,
            isSelected: false,
        });
    });
    return currLevelOptions;
};
