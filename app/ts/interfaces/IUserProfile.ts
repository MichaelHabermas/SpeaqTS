import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';

export interface IUserProfile {
    gender: Gender;
    userLanguage: Language;
    languageToLearn: Language | null;
}
