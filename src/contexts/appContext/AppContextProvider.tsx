import { characters, femaleVoices, maleVoices } from '@/src/data/characters';
import { go_fish_levels } from '@/src/data/go_fish_levels';
import { memory_levels } from '@/src/data/memory_levels';
import { Deck } from '@/src/ts/enums/Deck';
import { Game } from '@/src/ts/enums/Game';
import { Gender } from '@/src/ts/enums/Gender';
import { IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { DeckLevels, defaultGameLevels, type GamesLevels, type IGameLevel, type Stars } from '@/src/ts/interfaces/IGameLevel';
import { type IGameOption } from '@/src/ts/interfaces/IGameOption';
import { type IGameSettings } from '@/src/ts/interfaces/IGameSettings';
import { IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { Levels } from '@/src/ts/types';
import { GFLevels } from '@/src/ts/types/GoFish';
import { keysOf } from '@/src/ts/types/utils';
import { useStorage } from '@/src/utils/appStorage/useStorage';
import { CHOOSE_OPTION_TRANSLATION_KEY, LEVEL_MIN } from '@/src/utils/constants';
import { initialLockedDecks } from '@/src/utils/createDeckOptions';
import { getIsChallengeLevel } from '@/src/utils/getIsChallengeLevel';
import { cloneDeep } from 'lodash';
import { createContext, PropsWithChildren, ReactElement, useContext, useEffect, useReducer } from 'react';
import { AppDataActionType } from './AppDataAction';
import { appDataReducer, IAppData } from './appDataReducer';
import { defaultAppData } from './defaultAppData';
import { type IAppContext } from './IAppContext';

const { Numbers1, Numbers2, Numbers3, Feelings1, Animals1, Food1, Prepositions1, ShapesAndColors1 } = Deck;
const { FullDataReset, SetAppData, UpdateGameSettings, SetGameCharacters, UpdateUserProfile, UpdateLevelOptions, SetLevelOptions, UpdateDeckOptions } =
  AppDataActionType;
const DECK_UNLOCK_PROGRESSION: Deck[] = [Numbers1, Numbers2, ShapesAndColors1, Food1, Animals1, Numbers3, Prepositions1] as const; // add feelings1 later
const NUM_STARS_PER_LVL = 3;
const PERCENT_COMPLETED_TO_UNLOCK = 0.7;

const AppContext = createContext<IAppContext>({} as IAppContext);

const useProvideApp = (): IAppContext => {
  const [appData, appDataDispatch] = useReducer(appDataReducer, defaultAppData);

  const { userProfile, gameSettings, deckOptions, gameChars, gameOptions, gameLevelOptions } = appData;
  const { currentGame, currentLevel, currentDeckName } = gameSettings;
  const { languageToLearn } = userProfile;

  const isProfileCreated: boolean = !!languageToLearn;
  const currLvl: number = currentLevel ?? LEVEL_MIN;
  const deckLevels: DeckLevels = gameLevelOptions[currentGame];
  const levelOptions: IGameLevel[] = deckLevels[currentDeckName ?? Numbers1];
  const unlockedDecks: Deck[] = deckOptions[currentGame]?.filter(({ unlocked }) => unlocked).map(({ name }) => name) ?? []; // look at me
  const edgeDeck: Deck | null = unlockedDecks.length ? unlockedDecks[unlockedDecks.length - 1] : null;
  const currentGameDeckTotalStars = getCurrentGameDeckTotalStars(levelOptions);
  const isSandBoxLevel: boolean = levelOptions.length > 0 && currLvl === levelOptions.length + 1;
  const isChallengeLevel: boolean = getIsChallengeLevel(currLvl, isSandBoxLevel);

  const resetProfile = (): void => appDataDispatch({ type: FullDataReset });

  const setAppData = (newAppData: IAppData): void => appDataDispatch({ type: SetAppData, payload: newAppData });

  const updateGameSettings = (newSettings: Partial<IGameSettings>): void => appDataDispatch({ type: UpdateGameSettings, payload: newSettings });

  const updateUserProfile = (profileUpdate: Partial<IUserProfile>): void => appDataDispatch({ type: UpdateUserProfile, payload: profileUpdate });

  const updateDeckOptions = (decksUpdate: IGameOption<Deck>[]): void => appDataDispatch({ type: UpdateDeckOptions, payload: decksUpdate });

  /** Updates levels of current game by deck */
  const updateLevelOptions = (updatedLevels: IGameLevel[]): void => appDataDispatch({ type: UpdateLevelOptions, payload: updatedLevels });

  const setLevelOptions = (updatedLevels: GamesLevels): void => appDataDispatch({ type: SetLevelOptions, payload: updatedLevels });

  // This will need to change when the User can select their character
  const setGameCharacters = (): void => {
    if (!languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
      return;
    }

    const newGameChars: IGameCharacter[] = [];

    characters.forEach((char) => {
      const voices = char.gender === Gender.Male ? maleVoices : femaleVoices;
      newGameChars.push({
        ...char,
        name: char.name[languageToLearn],
        charVoice: voices[languageToLearn],
      });
    });

    // Find the first character with the matching gender and move it to the front
    const playerCharIndex = newGameChars.findIndex((char) => char.gender === userProfile.userGender);
    if (playerCharIndex !== -1) {
      const playerChar = newGameChars[playerCharIndex];
      newGameChars.splice(playerCharIndex, 1);
      newGameChars.unshift(playerChar);
      updateUserProfile({ playerChar });
    }

    appDataDispatch({ type: SetGameCharacters, payload: newGameChars });
  };

  const updateLevel = (stars: Stars): void => {
    const levelOptionsUpdate: IGameLevel[] = levelOptions.map((lvl) => {
      // TODO: handle challenge level
      if (isSandBoxLevel) {
        // TODO: handle Sandbox level
      }
      if (currLvl === Number(lvl.level)) {
        // same level
        return { ...lvl, stars };
      }
      if (currLvl + 1 === Number(lvl.level)) {
        // level after
        return { ...lvl, unlocked: true };
      }

      return lvl;
    });

    updateLevelOptions(levelOptionsUpdate);
  };

  const incrementGameLevel = (): void => {
    updateGameSettings({ currentLevel: currLvl + 1 });
  };

  /** When changing decks, rebuild the available levels for the new deck. */
  const handleLevelOnDeckChange = (): void => {
    let newCurrentLevel = 1;
    const firstLockedLevel = levelOptions.find((level) => !level.unlocked);

    if (firstLockedLevel) {
      newCurrentLevel = Number(firstLockedLevel.level) - 1;
    }

    updateGameSettings({ currentLevel: newCurrentLevel });
  };

  const unlockNextDeck = (): void => {
    const newDeckOptions: IGameOption<Deck>[] = cloneDeep(deckOptions[currentGame]);
    let hasDeckUnlocked = false;

    DECK_UNLOCK_PROGRESSION.forEach((deck) => {
      if (deck !== Feelings1 && !hasDeckUnlocked) {
        const currDeckOption = newDeckOptions.find(({ name }) => name === deck);

        if (currDeckOption && !currDeckOption.unlocked) {
          hasDeckUnlocked = true;
          currDeckOption.unlocked = true;
        }
      }
    });

    updateDeckOptions(newDeckOptions);
  };

  const createOption = (level: string, deck: Deck): IGameLevel => {
    const isInitialUnlocked = !initialLockedDecks.includes(deck);
    const numLvl = Number(level);
    const unlocked = isInitialUnlocked ? numLvl === 1 : numLvl <= 6;

    return { level, unlocked, stars: 0 };
  };

  const createDefaultLevelOptions = (): GamesLevels => {
    if (!languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
      return defaultGameLevels;
    }

    const newGameLevels: GamesLevels = { ...defaultGameLevels };
    const memoryLevels: Levels = memory_levels[languageToLearn].levels;
    const goFishLevels: GFLevels = go_fish_levels[languageToLearn].levels;

    const memoryOptionsArray: string[] = keysOf(memoryLevels);
    const goFishOptionsArray: string[] = Object.keys(goFishLevels);
    const decks: Deck[] = Object.values(Deck);

    decks.forEach((deck) => {
      const currMemoryOptions: IGameLevel[] = [];
      const currGoFishOptions: IGameLevel[] = [];

      memoryOptionsArray.forEach((level) => currMemoryOptions.push(createOption(level, deck)));
      goFishOptionsArray.forEach((level) => currGoFishOptions.push(createOption(level, deck)));

      newGameLevels[Game.MatchAndMemory][deck] = currMemoryOptions;
      newGameLevels[Game.GoFish][deck] = currGoFishOptions;
    });

    return newGameLevels;
  };

  const resetLevelOptions = (): void => {
    const newLevelOptions: GamesLevels = createDefaultLevelOptions();
    setLevelOptions(newLevelOptions);
  };

  const getCurrentLevelStars = (): Stars => levelOptions.find(({ level }) => Number(level) === currLvl)?.stars ?? 0;

  function getCurrentGameDeckTotalStars(lvlOptions: IGameLevel[]): number {
    return lvlOptions.reduce((acc, currLvl) => (currLvl.unlocked ? acc + currLvl.stars : 0), 0);
  }

  // not yet used
  // const getCurrentGameTotalStars = (game: Game): number => {
  //   let totalStars = 0;
  //   const decks = Object.values(Deck);

  //   decks.forEach((deck) => {
  //     totalStars += getCurrentGameDeckTotalStars(gameLevelOptions[game][deck]);
  //   });

  //   return totalStars;
  // };

  // not yet used
  // const getCurrentTotalStars = (): number => {
  //   let totalStars = 0;
  //   const games = Object.values(Game);

  //   games.forEach((game) => {
  //     totalStars += getCurrentGameTotalStars(game);
  //   });

  //   return totalStars;
  // };

  // TODO: FIX ME levelOptions, across decks and games
  /** For testing purposes */
  const unlockAllLevelOptions = (): void => {
    // const game s = Object.values(Game);
    // const decks = Object.values(Deck);

    // const newGameLevels: GamesLevels = games

    const newLevelOptions: IGameLevel[] = levelOptions.map((option) => ({ ...option, unlocked: true }));
    updateLevelOptions(newLevelOptions);
  };

  useStorage({ appData, setAppData });

  // Prevents changing to a locked level on deck change
  useEffect(() => {
    if (currentDeckName) {
      handleLevelOnDeckChange();
    }
  }, [currentDeckName, currentGame]);

  useEffect(() => {
    setGameCharacters();
  }, [languageToLearn]);

  /** Deck unlock mechanism. TODO: Verify functionality */
  useEffect(() => {
    const requiredStarsToUnlockNextLevel = levelOptions.length * NUM_STARS_PER_LVL * PERCENT_COMPLETED_TO_UNLOCK;
    if (currentDeckName === edgeDeck && currentGameDeckTotalStars >= requiredStarsToUnlockNextLevel) {
      unlockNextDeck();
    }
  }, [currentGameDeckTotalStars]);

  return {
    deckOptions,
    gameOptions,
    gameSettings,
    getCurrentGameDeckTotalStars,
    getCurrentLevelStars,
    incrementGameLevel,
    isChallengeLevel,
    isProfileCreated,
    levelOptions,
    resetLevelOptions,
    resetProfile,
    unlockAllLevelOptions,
    updateGameSettings,
    updateLevel,
    updateUserProfile,
    userProfile,
    gameChars,
  };
};

export function useAppContext(): IAppContext {
  return useContext(AppContext);
}

export function ProvideAppContext({ children }: PropsWithChildren): ReactElement {
  const contextValue: IAppContext = useProvideApp();
  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
