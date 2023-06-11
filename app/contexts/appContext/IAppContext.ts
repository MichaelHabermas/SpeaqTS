import { ImageSourcePropType } from 'react-native';

// import { gameAudio } from '../../../assets';

// const { marimba, cardFlipSound, cupBtnSound } = gameAudio.soundFX;

// export enum soundEffects {
//     mainBtn = marimba,
//     cardFlip = cardFlipSound,
//     cupBtnSFX = cupBtnSound,
// }

export interface IImageAsset {
    id: string;
    image: ImageSourcePropType;
}

export interface IHelpCard extends IImageAsset {
    name: string;
}

export interface ICharacter extends IImageAsset {
    name: Record<Language, string>;
    gender: Gender;
}

export enum ScreenName {
    GameOver = 'GAME_OVER',
    GamePlay = 'GAME_PLAY',
    Help = 'HELP',
    LevelSelect = 'LEVEL_SELECT',
    Options = 'OPTIONS',
    OptionsReset = 'OPTIONS_RESET',
    Start = 'START',
    UserProfile = 'USER_PROFILE',
}

export enum Language {
    English = 'ENGLISH',
    Spanish = 'SPANISH',
    French = 'FRENCH',
    Italian = 'ITALIAN',
    German = 'GERMAN',
    Russian = 'RUSSIAN',
}

export interface ICard extends IImageAsset { //
    isFlipped: boolean;
    languages: Record<Language, string>;
}

export interface IAccessStatus {
    unlocked: boolean;
    completed: boolean;
}

export interface IDeckSettings extends IAccessStatus {
    isSelected: boolean;
    deck: ICard[];
}

export enum Gender {
    Male,
    Female,
    // TODO: how will we handle other genders?
}

export enum Games {
    MatchAndMemory = 'MATCH_AND_MEMORY',
}

export enum DeckName { //
    Numbers1 = 'NUMBERS_1',
    Numbers2 = 'NUMBERS_2',
    Numbers3 = 'NUMBERS_3',
    Food1 = 'FOOD_1',
    Animals1 = 'ANIMALS_1',
    Feelings1 = 'FEELINGS_1',
    Prepositions1 = 'PREPOSITIONS_1',
    ShapesAndColors1 = 'SHAPES_AND_COLORS_1',
}

export interface IGameSettings { //
    currentGame: Games;
    currentLevel: number;
    currentDeckName: DeckName | null;
}

export interface IUserProfile { //
    gender: Gender;
    userLanguage: Language;
    languageToLearn: Language | null;
}

export interface IGameOptionsSettings {
    unlocked: boolean;
    completed: boolean;
    isSelected: boolean;
}

export interface IGameDeck extends IGameOptionsSettings { //
    name: DeckName;
}

export interface IGameLevel extends IGameOptionsSettings { //
    level: number;
}

export interface ICardChoice {
    cardText: string;
    cardIndex: number;
}

export interface ISentenceParts {
    pre: string;
    post: string;
}

export interface ILevelParts extends IAccessStatus {
    sentences: ISentenceParts[];
}

// TODO: change string to number?
export type Level = Record<string, ILevelParts>;
export type MatchAndMemLevels = Record<Language, Level>;
export type Decks = Record<DeckName, IDeckSettings>;

export interface IAppContext {
    // app (maybe)
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    setUserProfile: (userProfile: IUserProfile) => void;
    defaultUserProfile: IUserProfile;
    resetProfile: () => void;

    // game (maybe)
    gameSettings: IGameSettings;
    setGameSettings: (gameSettings: IGameSettings) => void;
    increaseLevel: () => void;
    currentDeck: ICard[];
    setCurrentDeck: (deck: ICard[]) => void;
    deckOptions: IGameDeck[];
    setDeckOptions: (deckOptions: IGameDeck[]) => void;
    handleDeckSelection: (deckName: DeckName) => void;
    levelOptions: IGameLevel[];
    setLevelOptions: (levelOptions: IGameLevel[]) => void;
    handleLevelSelection: (level: number) => void;
}
