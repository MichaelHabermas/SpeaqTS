import { createContext, ReactElement, useContext, useReducer } from 'react';
import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { memory_levels } from '@/data/memory_levels';
import { Language } from '@/ts/enums/Language';
import { GamesLevels, IGameLevel, Stars } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { keysOf } from '@/ts/types/utils';
import { useStorage } from '@/utils/appStorage/useStorage';
import { LEVEL_MIN } from '@/utils/constants';
import { go_fish_levels } from '@/data/go_fish_levels';
import { Game } from '@/ts/enums/Game';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

    const { userProfile, gameSettings, deckOptions, gameOptions, gameLevelOptions, levels } = appData;
    const { currentGame, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const isProfileCreated: boolean = !!languageToLearn;
    const currLvl: number = currentLevel ?? LEVEL_MIN;
    const levelOptions: IGameLevel[] = gameLevelOptions[currentGame];

    const resetProfile = (): void => {
        appDataDispatch({ type: AppDataActionType.FullDataReset });
    };

    const setAppData = (newAppData: IAppData): void => {
        appDataDispatch({ type: AppDataActionType.SetAppData, payload: newAppData });
    };

    const resetLevels = (): void => {
        appDataDispatch({ type: AppDataActionType.ResetLevels });
    };

    const updateGameSettings = (newSettings: Partial<IGameSettings>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateGameSettings, payload: newSettings });
    };

    const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateUserProfile, payload: profileUpdate });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({ type: AppDataActionType.UpdateLevelOptions, payload: updatedLevels });
    };

    const setLevelOptions = (updatedLevels: GamesLevels): void => {
        appDataDispatch({ type: AppDataActionType.SetLevelOptions, payload: updatedLevels });
    };

    const updateLevel = (stars: Stars): void => {
        const levelOptionsUpdate: IGameLevel[] = gameLevelOptions[currentGame].map((lvl) => {
            if (currLvl === Number(lvl.level)) {
                // same level
                return { ...lvl, stars };
            } else if (currLvl + 1 === Number(lvl.level)) {
                // level after
                return { ...lvl, unlocked: true };
            }
            // TODO: handle challenge level
            // TODO: handle Sandbox level
            return lvl;
        });

        updateLevelOptions(levelOptionsUpdate);
    };

    const incrementGameLevel = (): void => {
        if (!currentLevel) {
            throw new Error('Cannot increment game level: Game level is not set');
        }
        updateGameSettings({ currentLevel: currentLevel + 1 });
    };

    const createDefaultLevelOptions = (): GamesLevels => {
        if (!languageToLearn) {
            return { [Game.MatchAndMemory]: [], [Game.GoFish]: [] };
        }

        const currMemoryOptions: IGameLevel[] = [];
        const currGoFishOptions: IGameLevel[] = [];
        const memoryLevels: Levels = memory_levels[languageToLearn];
        const goFishLevels = go_fish_levels[languageToLearn];
        const memoryOptionsArray: string[] = keysOf(memoryLevels);
        const goFishOptionsArray: string[] = keysOf(goFishLevels) as string[];
        const createOption = (level: string): IGameLevel => ({ level, unlocked: Number(level) === 1, stars: 0 });

        memoryOptionsArray.forEach((level) => currMemoryOptions.push(createOption(level)));
        goFishOptionsArray.forEach((level) => currGoFishOptions.push(createOption(level)));

        return {
            [Game.MatchAndMemory]: currMemoryOptions,
            [Game.GoFish]: currGoFishOptions,
        };
    };

    const resetLevelOptions = (): void => {
        resetLevels();
        const newLevelOptions: GamesLevels = createDefaultLevelOptions();
        setLevelOptions(newLevelOptions);
    };

    const getCurrentGameStars = (): Stars => {
        return levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
    };

    const getCurrentTotalStars = (): number => {
        // Fix me re above
        // Also, across decks and games?
        return levelOptions.reduce((acc, currLvl) => (currLvl.unlocked ? acc + currLvl.stars : 0), 0);
    };

    // For testing purposes
    const unlockAllLevelOptions = (): void => {
        const newLevelOptions: IGameLevel[] = levelOptions.map((option) => ({ ...option, unlocked: true }));
        updateLevelOptions(newLevelOptions);
    };

    useStorage({ appData, setAppData });

    return {
        levels,
        userProfile,
        isProfileCreated,
        resetProfile,
        updateUserProfile,
        resetLevelOptions,
        gameSettings,
        incrementGameLevel,
        deckOptions,
        gameOptions,
        levelOptions,
        updateGameSettings,
        currLearningLanguage,
        unlockAllLevelOptions,
        updateLevel,
        getCurrentTotalStars,
        getCurrentGameStars,
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): ReactElement {
    const contextValue: IAppContext = useProvideApp();
    return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
