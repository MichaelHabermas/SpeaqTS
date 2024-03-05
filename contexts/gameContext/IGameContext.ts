import { IGameCard } from '@/ts/interfaces/ICard';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { Stars } from '@/ts/interfaces/IGameLevel';
import { ISentenceParts } from '@/ts/interfaces/ISentenceParts';
import { Dispatch, SetStateAction } from 'react';

export interface IGameContext {
    currentDeck: IGameCard[];
    setCurrentGameDeck: () => void;
    streak: number;
    speaker: ICharacter;
    currCardToChoose: IGameCard | undefined;
    resetGame: () => void;
    requests: ISentenceParts[];
    requestIdx: number;
    handleGameOver: (stars: Stars) => void;
    handleCorrectCardChoice: () => void;
    updateStars: (setState: Dispatch<SetStateAction<number>>) => void;
    setHelpClicks: Dispatch<SetStateAction<number>>;
    handleCardTap: (cardText: string) => void;
    request: ISentenceParts;
    isClosersOpen: boolean;
    speechCount: number;
}
