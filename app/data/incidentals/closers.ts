import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const c = [];

const GENERAL_CLOSERS: GeneralIncidentals = {
    '1': {
        [Language.English]: ['Bye!', 'Good job!', 'Well done!', 'Goodbye!', 'Congratulations!', 'Nice work!'],
        [Language.Spanish]: ['¡Chao!', 'Adiós', 'Mucho gusto'],
        [Language.French]: ['Au revoir', 'Bonsoir'],
        [Language.Italian]: ['Arrivederci!', 'Ci vediamo', 'Ciao'],
        [Language.German]: ['Auf Wiedersehen', 'Tschüss'],
        [Language.Russian]: ['До свидания', 'Пока Пока'],
    },
    '2': {
        [Language.English]: [
            'Come back soon!',
            'Good game!',
            "Don't stop now!",
            'See you later!',
            'Keep up the hard work!',
            "You're doing great!",
            "Let's play again!",
        ],
        [Language.Spanish]: ['¡Vale!', 'Hasta la vista', 'Nos mantenemos en contacto'],
        [Language.French]: ['Merci et au revoir !'],
        [Language.Italian]: ['Ci vediamo domani!', 'È stato un piacere!', 'A presto'],
        [Language.German]: ['Einen schönen Tag', "Mach's gut", 'War nett, mit Ihnen zu sprechen'],
        [Language.Russian]: ['Всего хорошего', 'Увидимся!'],
    },
    '3': {
        [Language.English]: [
            'See you next time!',
            'Be good!',
            "Don't go!",
            'Keep it going!',
            'See you around',
            'Take it easy',
            'That was fun!',
        ],
        [Language.Spanish]: ['¡Nos vemos!', 'Fue un placer'],
        [Language.French]: ['Je vous salue'],
        [Language.Italian]: ['Grazie e prego'],
        [Language.German]: ['Alles Gute', 'Sie gesehen zu haben', 'Bis zum nächsten Mal'],
        [Language.Russian]: ['До встречи', 'Берегите себя', 'До связи!'],
    },
    '4': {
        [Language.English]: ['Later!', 'Later, tater', 'Great stuff!', 'See you later, alligator!', 'You got lucky!'],
        [Language.Spanish]: ['¡Hasta luego!', 'Me despido', 'Me encantó hablar contigo'],
        [Language.French]: [],
        [Language.Italian]: ['Buondì!', 'Buondì a tutti!', 'Alla prossima', 'È tardi, meglio andare', 'Grazie per tutto!'],
        [Language.German]: ['Komm gut nach Hause', 'Schön, dich'],
        [Language.Russian]: ['Бывай', 'Ну, ладно', 'Всем удачи!', 'Нужно бежать'],
    },
} as const;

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
} as const;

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
        [Language.English]: ['Have a good day!', 'Have a nice day!'],
        [Language.Spanish]: ['Que tengas un buen día'],
        [Language.French]: ['Bonne journée', 'Merci, bonne journée !', 'Passez une bonne journée'],
        [Language.Italian]: ['Buona giornata'],
        [Language.German]: [],
        [Language.Russian]: [],
    },
    [TimeOfDay.Evening]: {
        [Language.English]: [
            'Sleep well!',
            'Good night',
            'Have a good night',
            'Have a good evening',
            'Have a nice night',
            'Have a nice evening',
        ],
        [Language.Spanish]: ['Que tengas un buen noche', 'Que tengas un buen tarde'],
        [Language.French]: ['Bonne soirée', 'Passez une bonne soirée', 'Bonne nuit'],
        [Language.Italian]: ['Buona sera'],
        [Language.German]: [],
        [Language.Russian]: [],
    },
} as const;

export const closers: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_CLOSERS,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_CLOSERS,
    [IncidentalCategory.Gender]: GENDERED_CLOSERS,
} as const;
