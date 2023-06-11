import { Navigation } from '../../screens/screenTypes';
import { DeckName } from '../../ts/enums/DeckName';
import { Language } from '../../ts/enums/Language';
import { ICard } from '../../ts/interfaces/ICard';
import { ICardChoice } from '../../ts/interfaces/ICardChoice';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { IGameDeck } from '../../ts/interfaces/IGameDeck';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { IGameSettings } from '../../ts/interfaces/IGameSettings';
import { ISentenceParts } from '../../ts/interfaces/ISentenceParts';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';

// import { gameAudio } from '../../../assets';
// const { marimba, cardFlipSound, cupBtnSound } = gameAudio.soundFX;

// export enum soundEffects {
//     mainBtn = marimba,
//     cardFlip = cardFlipSound,
//     cupBtnSFX = cupBtnSound,
// }

export interface IAppContext {
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    setUserProfile: (userProfile: IUserProfile) => void;
    defaultUserProfile: IUserProfile;
    resetProfile: () => void;

    gameSettings: IGameSettings;
    setGameSettings: (gameSettings: IGameSettings) => void;
    incrementGameLevel: () => void;
    currentDeck: ICard[];
    setCurrentDeck: (deck: ICard[]) => void;
    deckOptions: IGameDeck[];
    setDeckOptions: (deckOptions: IGameDeck[]) => void;
    handleDeckSelection: (deckName: DeckName) => void;
    levelOptions: IGameLevel[];
    setLevelOptions: (levelOptions: IGameLevel[]) => void;
    handleLevelSelection: (level: number) => void;

    streak: number;
    speaker: ICharacter;
    currCardToChoose: ICardChoice;
    resetGame: () => void;
    requests: ISentenceParts[];
    requestIdx: number;
    handleGameOver: (navigation: Navigation) => void;
    handleCorrectCardChoice: () => void;
    currLanguage: Language;
}
