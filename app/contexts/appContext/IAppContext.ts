import { ImageSourcePropType } from 'react-native';
import {StyleSheetTypes} from "../../styles/config/styles";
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
    English = 'English',
    Spanish = 'Spanish',
    French = 'French',
    Italian = 'Italian',
    German = 'German',
    Russian = 'Russian',
}

export interface ICard extends IImageAsset {
    isFlipped: boolean;
    languages: Record<Language, string>;
}

export interface IAccessStatus {
    unlocked: boolean,
    completed: boolean,
}

export interface IDeckSettings extends IAccessStatus {
    isSelected: boolean,
    deck: ICard[],
}

export enum Gender {
    Male,
    Female,
    // TODO: how will we handle other genders?
}

export enum Games {
    MatchAndMemory = 'Match and Memory',
}

export enum DeckName {
    Numbers1 = 'Numbers 1',
    Numbers2 = 'Numbers 2',
    Numbers3 = 'Numbers 3',
    Food1 = 'Food 1',
    Animals1 = 'Animals 1',
    Feelings1 = 'Feelings',
    Prepositions1 = 'Prepositions',
    ShapesAndColors1 = 'Shapes & Colors',
}

export interface IGameSettings {
    currentGame: Games;
    currentLevel: number;
    currentDeckName: DeckName,
}

export interface IUserProfile {
    gender: Gender;
    userLanguage: Language;
    languageToLearn: Language | null;
}

export interface IGameOptionsSettings {
    unlocked: boolean;
    completed: boolean;
    isSelected: boolean;
}

export interface IGameDeck extends IGameOptionsSettings {
    name: DeckName;
}

export interface IGameLevel extends IGameOptionsSettings {
    level: number;
}

export interface ICardChoice {
    cardText: string;
    cardIndex: number;
}

export interface ISentenceParts extends IAccessStatus {
    pre: string;
    post: string;
}

export interface ILevel extends Record<number, ISentenceParts> {}

export interface ILevels extends Record<'levels', ILevel> {}

export interface IAppContext {
    // app (maybe)
    styles: {[p: string]: StyleSheetTypes}, // TODO: do something about this
    isProfileCreated: boolean;
    userProfile: IUserProfile;
    setUserProfile: (userProfile: IUserProfile) => void;
    defaultUserProfile: IUserProfile,
    resetProfile: () => void;
    // game (maybe)
    gameSettings: IGameSettings;
    setGameSettings: (gameSettings: IGameSettings) => void;
    streak: number;
    setStreak: (newStreak: number) => void;
    speaker: ICharacter;
    setSpeaker: (character: ICharacter) => void;
    currentDeck: ICard[];
    setCurrentDeck: (deck: ICard[]) => void;
    increaseLevel: () => void;
    shuffleAndSet: () => void;
    // TODO: rename this parameter (array)
    determineNextCard: (array: number[]) => void;
    resetGame: () => void;
    setBubbleText: () => void;
    handleCorrectCardChoice: () => void;
    remainingCardIdxs: number[];
    currCardToChoose: ICardChoice;
}


