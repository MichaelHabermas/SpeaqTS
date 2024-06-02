import { createContext, ReactElement, useContext, useReducer } from 'react';
import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { IAppContext } from './IAppContext';
import { language_levels } from '@/data/language_levels';
import { Deck } from '@/ts/enums/Deck';
import { Language } from '@/ts/enums/Language';
import { IGameLevel, Stars } from '@/ts/interfaces/IGameLevel';
import { IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { keysOf } from '@/ts/types/utils';
import { useStorage } from '@/utils/appStorage/useStorage';
import { LEVEL_MIN } from '@/utils/constants';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
    const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

    const { userProfile, gameSettings, deckOptions, levelOptions, levels } = appData;
    const { currentGame, currentLevel } = gameSettings;
    const { languageToLearn } = userProfile;

    const currLearningLanguage: Language = languageToLearn ?? Language.English;
    const isProfileCreated: boolean = !!languageToLearn;
    const currLvl: number = currentLevel ?? LEVEL_MIN;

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

    const handleLevelSelection = (level: number): void => {
        updateGameSettings({ currentLevel: Number(level) });
    };

    const handleDeckSelection = (deckName: Deck): void => {
        updateGameSettings({ currentDeckName: deckName });
    };

    const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => {
        appDataDispatch({ type: AppDataActionType.UpdateUserProfile, payload: profileUpdate });
    };

    const updateLevelOptions = (updatedLevels: IGameLevel[]): void => {
        appDataDispatch({ type: AppDataActionType.UpdateLevelOptions, payload: updatedLevels });
    };

    const updateLevel = (stars: Stars): void => {
        const levelOptionsUpdate: IGameLevel[] = levelOptions.map((lvl) => {
            if (currLvl === Number(lvl.level)) {
                // same level
                return { ...lvl, stars, completed: stars === 3 };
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

    /** TODO: uncomment when second game implemented */
    // const handleGameSelection = (newGame: Game): void => {
    //     updateGameSettings({ currentGame: newGame });
    // };

    const incrementGameLevel = (): void => {
        if (!currentLevel) {
            throw new Error('Cannot increment game level: Game level is not set');
        }
        handleLevelSelection(currentLevel + 1);
    };

    const createDefaultLevelOptions = (): IGameLevel[] => {
        if (!languageToLearn) {
            return [];
        }

        const currLevelOptions: IGameLevel[] = [];
        const languageLevel: Levels = language_levels[currentGame][languageToLearn];
        const levelOptionsArray: string[] = keysOf(languageLevel);

        levelOptionsArray.forEach((level) => {
            currLevelOptions.push({
                level,
                unlocked: Number(level) === 1,
                completed: false,
                stars: 0,
            });
        });
        return currLevelOptions;
    };

    const resetLevelOptions = (): void => {
        resetLevels();
        const newLevelOptions: IGameLevel[] = createDefaultLevelOptions();
        updateLevelOptions(newLevelOptions);
    };

    const getCurrentGameStars = (): Stars => {
        return levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;
    }

    const getCurrentTotalStars = (): number => {
        // Fix me re above
        return levelOptions.reduce((acc, currLvl) => currLvl.unlocked ? acc + currLvl.stars : 0, 0);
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
        handleDeckSelection,
        levelOptions,
        handleLevelSelection,
        currLearningLanguage,
        unlockAllLevelOptions,
        updateLevel,
        getCurrentTotalStars,
        getCurrentGameStars
    };
};

export function useAppContext(): IAppContext {
    return useContext(AppContext);
}

export function ProvideAppContext({ children }): ReactElement {
    const contextValue: IAppContext = useProvideApp();
    return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
