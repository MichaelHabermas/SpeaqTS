import { LanguageLearningOptionsType } from '../../utils/constants';
import { Gender } from '../enums/Gender';
import { Language } from '../enums/Language';

export interface IUserProfile {
    userGender: Gender;
    userLanguage: Language;
    languageToLearn: LanguageLearningOptionsType | null;
}
