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
    name: string;
    image: ImageSourcePropType;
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

export enum Gender {
    Male,
    Female,
    // TODO: how will we handle other genders?
}

export enum AvailableLanguages {
    English = 'English',
    Spanish ='Spanish',
    French = 'French',
    Italian = 'Italian',
    German = 'German',
    Russian = 'Russian',
}

export interface IUserProfile {
    gender: Gender;
    userLanguage: AvailableLanguages;
    languageToLearn: AvailableLanguages | null;
}

export interface IAppContext {
    profileCreated: boolean;
    // TODO: rename parameter
    setProfileCreated: (v: boolean) => void;
    userProfile: IUserProfile;
    setUserProfile;
    resetProfile: () => void;
    // charPlates: ICharPlates;
    // gameOver: boolean;
    // gameOverMessage: ImageSourcePropType;
    // isUserTurn: boolean;
    // playerHands: IPlayerHands;
    // removedCard: IImageAsset | null;
    //
    // handleSwitchPlate: () => void;
    // playSound: (soundEffect: soundEffects) => Promise<void>;
    // resetGame: () => void;
    // setGameOver: (gamePlayState: boolean) => void;
    // setGameOverMessage: (message: ImageSourcePropType) => void;
    // takePlayerTurn: (cardsOfTaker: IImageAsset[], cardsOfBeingTaken: IImageAsset[]) => void;
}
