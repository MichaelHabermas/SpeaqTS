import { createContext, ReactElement, useContext, useEffect, useReducer } from 'react';
import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { type IAppContext } from './IAppContext';
import { memory_levels } from '@/data/memory_levels';
import { Language } from '@/ts/enums/Language';
import { defaultGameLevels, type GamesLevels, type IGameLevel, type Stars } from '@/ts/interfaces/IGameLevel';
import { type IGameSettings } from '@/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { Levels } from '@/ts/types';
import { keysOf } from '@/ts/types/utils';
import { useStorage } from '@/utils/appStorage/useStorage';
import { LEVEL_MIN } from '@/utils/constants';
import { go_fish_levels } from '@/data/go_fish_levels';
import { Game } from '@/ts/enums/Game';
import { Deck } from '@/ts/enums/Deck';

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
  const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

  const { userProfile, gameSettings, deckOptions, gameOptions, gameLevelOptions, levels } = appData;
  const { currentGame, currentLevel, currentDeckName } = gameSettings;
  const { languageToLearn } = userProfile;

  const currLearningLanguage: Language = languageToLearn ?? Language.English;
  const isProfileCreated: boolean = !!languageToLearn;
  const currLvl: number = currentLevel ?? LEVEL_MIN;
  const levelOptions: IGameLevel[] = gameLevelOptions[currentGame][currentDeckName ?? Deck.Numbers1];

  const { FullDataReset, SetAppData, ResetLevels, UpdateGameSettings, UpdateUserProfile, UpdateLevelOptions, SetLevelOptions } = AppDataActionType;

  const resetProfile = (): void => appDataDispatch({ type: FullDataReset });

  const setAppData = (newAppData: IAppData): void => appDataDispatch({ type: SetAppData, payload: newAppData });

  const resetLevels = (): void => appDataDispatch({ type: ResetLevels });

  const updateGameSettings = (newSettings: Partial<IGameSettings>): void => appDataDispatch({ type: UpdateGameSettings, payload: newSettings });

  const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => appDataDispatch({ type: UpdateUserProfile, payload: profileUpdate });

  /** Updates levels of current game and deck */
  const updateLevelOptions = (updatedLevels: IGameLevel[]): void => appDataDispatch({ type: UpdateLevelOptions, payload: updatedLevels });

  const setLevelOptions = (updatedLevels: GamesLevels): void => appDataDispatch({ type: SetLevelOptions, payload: updatedLevels });

  const updateLevel = (stars: Stars): void => {
    const levelOptionsUpdate: IGameLevel[] = levelOptions.map((lvl) => {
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

  /** this is me **/
  const incrementGameLevel = (): void => {
    if (!currentLevel) {
      throw new Error('Cannot increment game level: Game level is not set');
    }
    updateGameSettings({ currentLevel: currentLevel + 1 });
  };

  const handleLevelOnDeckChange = (): void => {
    let newCurrentLevel = 1;
    const firstLockedLevel = levelOptions.find((level) => !level.unlocked);
    if (firstLockedLevel) {
      newCurrentLevel = Number(firstLockedLevel.level) - 1;
    }

    updateGameSettings({ currentLevel: newCurrentLevel });
  };

  const createOption = (level: string): IGameLevel => ({ level, unlocked: Number(level) === 1, stars: 0 });

  const createDefaultLevelOptions = (): GamesLevels => {
    if (!languageToLearn) {
      return defaultGameLevels;
    }

    const newGameLevels: GamesLevels = { ...defaultGameLevels };
    const memoryLevels: Levels = memory_levels[languageToLearn];
    const goFishLevels = go_fish_levels[languageToLearn];

    const memoryOptionsArray: string[] = keysOf(memoryLevels);
    const goFishOptionsArray: string[] = keysOf(goFishLevels) as string[];
    const decks: Deck[] = Object.values(Deck);

    decks.forEach((deck) => {
      const currMemoryOptions: IGameLevel[] = [];
      const currGoFishOptions: IGameLevel[] = [];

      memoryOptionsArray.forEach((level) => currMemoryOptions.push(createOption(level)));
      goFishOptionsArray.forEach((level) => currGoFishOptions.push(createOption(level)));

      newGameLevels[Game.MatchAndMemory][deck] = currMemoryOptions;
      newGameLevels[Game.GoFish][deck] = currGoFishOptions;
    });

    return newGameLevels;
  };

  const resetLevelOptions = (): void => {
    resetLevels();
    const newLevelOptions: GamesLevels = createDefaultLevelOptions();
    setLevelOptions(newLevelOptions);
  };

  const getCurrentGameStars = (): Stars => levelOptions.find(({ level }) => Number(level) === currentLevel)?.stars ?? 0;

  // Fix me re above
  // Also, across decks and games?
  const getCurrentTotalStars = (): number => levelOptions.reduce((acc, currLvl) => (currLvl.unlocked ? acc + currLvl.stars : 0), 0);

  /** For testing purposes */
  const unlockAllLevelOptions = (): void => {
    const newLevelOptions: IGameLevel[] = levelOptions.map((option) => ({ ...option, unlocked: true }));
    updateLevelOptions(newLevelOptions);
  };

  useStorage({ appData, setAppData });

  // Prevents changing to a locked level on deck change
  useEffect(() => {
    if (!currentDeckName) {
      return;
    }

    handleLevelOnDeckChange();
  }, [currentDeckName]);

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
