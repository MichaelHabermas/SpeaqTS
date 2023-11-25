import { MutableRefObject } from 'react';

import { Navigation } from '../../screens/screenTypes';
import { Deck } from '../../ts/enums/Deck';
import { Language } from '../../ts/enums/Language';
import { IGameCard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import {IGameLevel, Stars} from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';

export interface IAppContext {
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    resetProfile: () => void;
    resetLevelOptions: () => void;

    gameSettings: IGameSettings;
    incrementGameLevel: () => void;
    currentDeck: IGameCard[];
    deckOptions: IGameDeck[];
    handleDeckSelection: (deckName: Deck) => void;
    levelOptions: IGameLevel[];
    handleLevelSelection: (level: number) => void;
    updateUserProfile: (profileUpdate: Partial<IUserProfile>) => void;
    isGameInPlay: MutableRefObject<boolean>;
    setCurrentGameDeck: () => void;

    streak: number;
    speaker: ICharacter;
    currCardToChoose: ICardChoice;
    resetGame: () => void;
    requests: ISentenceParts[];
    requestIdx: number;
    handleGameOver: (navigation: Navigation, stars: Stars) => void;
    handleCorrectCardChoice: () => void;
    currLearningLanguage: Language;
}
