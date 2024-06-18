import { Deck } from '@/ts/enums/Deck';
import { Language } from '@/ts/enums/Language';
import { IGameOption } from '@/ts/interfaces/IGameOption';
import { GamesLevels, IGameLevel, Stars } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { Game } from '@/ts/enums/Game';

export interface IAppContext {
    levels: Levels | null;
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    resetProfile: () => void;
    resetLevelOptions: () => void;
    gameSettings: IGameSettings;
    incrementGameLevel: () => void;
    deckOptions: IGameOption<Deck>[];
    gameOptions: IGameOption<Game>[];
    levelOptions: IGameLevel[];
    updateGameSettings: (newSettings: Partial<IGameSettings>) => void;
    updateUserProfile: (profileUpdate: Partial<IUserProfile>) => void;
    currLearningLanguage: Language;
    unlockAllLevelOptions: () => void;
    updateLevel: (stars: Stars) => void;
    getCurrentTotalStars: () => number;
    getCurrentGameStars: () => Stars;
}
