import { MutableRefObject } from 'react';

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
import { PollyVoice } from '../../utils/polly/PollyVoice';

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
    resetProfile: () => void;
    resetLevelOptions: (lang: Language | null) => void;
    checkForAudioFile: (text: string, voiceId: PollyVoice) => Promise<string | undefined>;

    gameSettings: IGameSettings;
    incrementGameLevel: () => void;
    deckInPlay: ICard[];
    deckOptions: IGameDeck[];
    handleDeckSelection: (deckName: DeckName) => void;
    levelOptions: IGameLevel[];
    handleLevelSelection: (level: number) => void;
    updateUserProfile: (profileUpdate: Partial<IUserProfile>) => void;
    isGameInPlay: MutableRefObject<boolean>;

    fetchAudioJson: (audioKey: string) => Promise<string>;
    streak: number;
    speaker: ICharacter;
    currCardToChoose: ICardChoice;
    resetGame: () => void;
    requests: ISentenceParts[];
    requestIdx: number;
    handleGameOver: (navigation: Navigation) => void;
    handleCorrectCardChoice: () => void;
    currLearningLanguage: Language;

    updateLanguage: (newLanguage: Language) => void;
    t: (key: string) => string;
}
