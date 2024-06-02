import { Deck } from '@/ts/enums/Deck';
import { Language } from '@/ts/enums/Language';
import { IGameDeck } from '@/ts/interfaces/IGameDeck';
import { IGameLevel, Stars } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';

export interface IAppContext {
    levels: Levels | null;
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    resetProfile: () => void;
    resetLevelOptions: () => void;
    gameSettings: IGameSettings;
    incrementGameLevel: () => void;
    deckOptions: IGameDeck[];
    handleDeckSelection: (deckName: Deck) => void;
    levelOptions: IGameLevel[];
    handleLevelSelection: (level: number) => void;
    updateUserProfile: (profileUpdate: Partial<IUserProfile>) => void;
    currLearningLanguage: Language;
    unlockAllLevelOptions: () => void;
    updateLevel: (stars: Stars) => void;
    getCurrentTotalStars: () => number;
    getCurrentGameStars: () => Stars;
}
