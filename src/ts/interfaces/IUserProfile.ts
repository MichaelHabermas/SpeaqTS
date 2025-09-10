import { LanguageLearningOptionsType } from '@/src/utils/constants';
import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';
import { IGameCharacter } from './ICharacter';

export interface IUserProfile {
  userGender: Gender;
  userLanguage: Language;
  languageToLearn: LanguageLearningOptionsType | null;
  playerChar: IGameCharacter;
}
