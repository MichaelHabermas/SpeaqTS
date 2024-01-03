import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const GENDERED_CLOSERS: GenderedIncidentals = {
    [GenderTarget.User]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
    [GenderTarget.Self]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: [],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
};

const GENERAL_CLOSERS: GeneralIncidentals = {
    '1': {
        [Language.English]: ['Goodbye', 'See you later!'],
        [Language.Spanish]: ['¡Chao!', 'Adiós', 'Mucho gusto'],
        [Language.French]: ['Au revoir', 'Bonsoir'],
        [Language.Italian]: ['Arrivederci!', 'Ci vediamo', 'Ciao'],
        [Language.German]: ['Auf Wiedersehen', 'Tschüss'],
        [Language.Russian]: ['До свидания', 'Пока Пока'],
    },
    '2': {
        [Language.English]: ['Bye!', 'Good game!'],
        [Language.Spanish]: ['¡Vale!', 'Hasta la vista', 'Nos mantenemos en contacto'],
        [Language.French]: ['Merci et au revoir !'],
        [Language.Italian]: ['Ci vediamo domani!', 'È stato un piacere!', 'A presto'],
        [Language.German]: ['Einen schönen Tag', "Mach's gut", 'War nett, mit Ihnen zu sprechen'],
        [Language.Russian]: ['Всего хорошего', 'Увидимся!'],
    },
    '3': {
        [Language.English]: ['Nice work!', 'That was fun!', "Let's play again!", "Don't go!"],
        [Language.Spanish]: ['¡Nos vemos!', 'Fue un placer'],
        [Language.French]: ['Je vous salue'],
        [Language.Italian]: ['Grazie e prego'],
        [Language.German]: ['Alles Gute', 'Sie gesehen zu haben', 'Bis zum nächsten Mal'],
        [Language.Russian]: ['До встречи', 'Берегите себя', 'До связи!'],
    },
    '4': {
        [Language.English]: ['See you around', 'Later, tater', "You're doing great!"],
        [Language.Spanish]: ['¡Hasta luego!', 'Me despido', 'Me encantó hablar contigo'],
        [Language.French]: [],
        [Language.Italian]: ['Buondì!', 'Buondì a tutti!', 'Alla prossima', 'È tardi, meglio andare', 'Grazie per tutto!'],
        [Language.German]: ['Komm gut nach Hause', 'Schön, dich'],
        [Language.Russian]: ['Бывай', 'Ну, ладно', 'Всем удачи!', 'Нужно бежать'],
    },
};

const TIME_OF_DAY_CLOSERS: TimeOfDayIncidentals = {
    [TimeOfDay.Morning]: {
        [Language.English]: [],
        [Language.Spanish]: ['Que tengas un buen día'],
        [Language.French]: ['Bonne journée', 'Merci, bonne journée !', 'Passez une bonne journée'],
        [Language.Italian]: ['Buona giornata'],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    [TimeOfDay.Day]: {
        [Language.English]: [],
        [Language.Spanish]: ['Que tengas un buen día'],
        [Language.French]: ['Bonne journée', 'Merci, bonne journée !', 'Passez une bonne journée'],
        [Language.Italian]: ['Buona giornata'],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    [TimeOfDay.Evening]: {
        [Language.English]: ['Good night', 'Have a good night', 'Have a good evening'],
        [Language.Spanish]: ['Que tengas un buen noche', 'Que tengas un buen tarde'],
        [Language.French]: ['Bonne soirée', 'Passez une bonne soirée', 'Bonne nuit'],
        [Language.Italian]: ['Buona sera'],
        [Language.German]: [],
        [Language.Russian]: [],
    },
};

export const closers: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_CLOSERS,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_CLOSERS,
    [IncidentalCategory.Gender]: GENDERED_CLOSERS,
};
