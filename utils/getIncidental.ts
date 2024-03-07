import { LanguageLearningOptionsType } from './constants';
import { getRandomArrayElement } from './gameLogic';
import { getTimeOfDay, TimeOfDay } from './getTimeOfDay';
import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory } from '../data/incidentals/types';
import { Gender } from '../ts/enums/Gender';
import { keysOf } from '../ts/types/utils';

interface IGetIncidentalsProps {
    incidentals: IIncidentals;
    languageToLearn: LanguageLearningOptionsType;
    speakerGender: Gender;
    userGender: Gender;
    gameLevel: number;
}

const targets: GenderTarget[] = Object.values(GenderTarget);

const getGenderedIncidentals = (
    incidentals: IIncidentals,
    language: LanguageLearningOptionsType,
    speakerGender: Gender,
    userGender: Gender,
): string[] => {
    const genderedIncidentals: GenderedIncidentals = incidentals[IncidentalCategory.Gender];
    let incidentalList: string[] = [];

    const addOptions = (target: GenderTarget, gender: Gender): void => {
        incidentalList = [...incidentalList, ...genderedIncidentals[target][gender][language]];
    };

    targets.forEach((target) => {
        switch (target) {
            case GenderTarget.User: {
                addOptions(GenderTarget.User, userGender);
                break;
            }
            case GenderTarget.Self: {
                addOptions(GenderTarget.Self, speakerGender);
                break;
            }
            default: {
                throw new Error('Unhandled gendered target.');
            }
        }
    });

    return incidentalList;
};

const getGeneralIncidentals = (incidentals: IIncidentals, language: LanguageLearningOptionsType, gameLevel: number): string[] => {
    const generalIncidentals: GeneralIncidentals = incidentals[IncidentalCategory.General];
    const levelGroups: string[] = keysOf(generalIncidentals);
    let incidentalList: string[] = [];

    levelGroups.forEach((level) => {
        if (Math.ceil(gameLevel / 5) <= Number(level)) {
            incidentalList = [...incidentalList, ...generalIncidentals[level][language]];
        }
    });

    return incidentalList;
};

const getTimeOfDayIncidentals = (incidentals: IIncidentals, language: LanguageLearningOptionsType): string[] => {
    const currTimeOfDay: TimeOfDay = getTimeOfDay();
    const timeOfDayIncidentals: GeneralIncidentals = incidentals[IncidentalCategory.TimeOfDay];

    return timeOfDayIncidentals[currTimeOfDay][language];
};

export const getIncidental = ({ incidentals, languageToLearn, speakerGender, userGender, gameLevel }: IGetIncidentalsProps): string => {
    let incidentalOptions: string[] = getGeneralIncidentals(incidentals, languageToLearn, gameLevel);

    if (gameLevel > 10) {
        const genderedIncidentals: string[] = getGenderedIncidentals(incidentals, languageToLearn, speakerGender, userGender);
        const timeOfDayIncidentals: string[] = getTimeOfDayIncidentals(incidentals, languageToLearn);
        incidentalOptions = [...incidentalOptions, ...genderedIncidentals, ...timeOfDayIncidentals];
    }

    return getRandomArrayElement(incidentalOptions);
};
