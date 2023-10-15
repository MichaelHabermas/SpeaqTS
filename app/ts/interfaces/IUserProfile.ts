import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';

export type StoredStars = Record<Language, number>;

export interface IUserProfile {
    gender: Gender;
    userLanguage: Language;
    languageToLearn: Language | null;
    starsByLanguage: StoredStars;
}
