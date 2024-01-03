import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const GENERAL_OPENERS: GeneralIncidentals = {
    '1': {
        [Language.English]: ['Hello', 'Hi!', 'Ready?'],
        [Language.Spanish]: ['¡Hola!', '¿Cómo va?'],
        [Language.French]: ['Bonjour', 'Salut'],
        [Language.Italian]: ['Ciao', 'Buongiorno', 'Piacere', 'Pronto!'],
        [Language.German]: ['Hallo', 'Freut mich, Sie kennenzulernen'],
        [Language.Russian]: ['Здравствуйте', 'Привет', 'Как дела?'],
    },
    '2': {
        [Language.English]: ['Hey', 'How are you?'],
        [Language.Spanish]: ['¿Cómo estás?', 'Buenas', '¿Como te va?'],
        [Language.French]: ['Comment tu vas ?'],
        [Language.Italian]: ['Salve', 'Prego', 'Che piacere vederti!', 'Buona fortuna!'],
        [Language.German]: ['Wie geht es Ihnen?', 'Grüß dich'],
        [Language.Russian]: ['Здорово!', 'Погнали!'],
    },
    '3': {
        [Language.English]: ["Let's go!", "What's going on?"],
        [Language.Spanish]: ['¿Qué tal?', '¿Qué tal tu día?', "Comment allez-vous aujourd'hui?"],
        [Language.French]: ['Bonsoir', 'Coucou', 'Ça roule ?'],
        [Language.Italian]: ['Come stai?', 'Come va?', 'Buon pomeriggio', 'Come stai?', 'Buongiorno a tutti'],
        [Language.German]: ['Servus!', 'Wie gehts?'],
        [Language.Russian]: ['Всё хорошо?', 'Приветствую!', 'Привет, кореш!'],
    },
    '4': {
        [Language.English]: ["How's it going?", 'Ready to play?'],
        [Language.Spanish]: ['Mucho gusto', '¿Cómo te vas?', '¡Venga!'],
        [Language.French]: ['Ça va ?', 'Comment allez-vous ?'],
        [Language.Italian]: ['Buonasera', 'Contento di vederti!', 'Tutto bene?', 'Buongiorno a te'],
        [Language.German]: ["Wie läuft's?"],
        [Language.Russian]: ['Ну привет!', 'Как жизнь?', 'Давно не виделись!', 'Здорово, земляк!', 'Ни пуха, ни пер'],
    },
};

const GENDERED_OPENERS: GenderedIncidentals = {
    [GenderTarget.User]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: ['Buongiorno Signora', 'Buongiorno Signorina'],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: [],
            [Language.Italian]: ['Buongiorno Signore'],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
    [GenderTarget.Self]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: ['Enchantée', 'Ravie de vous revoir'],
            [Language.Italian]: ['Contenta di vederti!', 'Buongiorno amore mia'],
            [Language.German]: [],
            [Language.Russian]: ['Радa Вас видеть', 'Радa тебя видеть!'],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [],
            [Language.French]: ['Enchanté', 'Ravi de vous revoir'],
            [Language.Italian]: ['Contento di vederti!', 'Buongiorno amore mio'],
            [Language.German]: [],
            [Language.Russian]: ['Рад Вас видеть', 'Рад тебя видеть!'],
        },
    },
};

const TIME_OF_DAY_OPENERS: TimeOfDayIncidentals = {
    [TimeOfDay.Morning]: {
        [Language.English]: ['Good Morning'],
        [Language.Spanish]: ['Buenos días'],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: ['Guten Morgen'],
        [Language.Russian]: ['Доброе утро'],
    },
    [TimeOfDay.Day]: {
        [Language.English]: [],
        [Language.Spanish]: ['Buenos días'],
        [Language.French]: [],
        [Language.Italian]: [],
        [Language.German]: ['Guten Tag'],
        [Language.Russian]: ['Добрый день'],
    },
    [TimeOfDay.Evening]: {
        [Language.English]: ['Good evening'],
        [Language.Spanish]: ['Buenas tardes', 'Buenas noches'],
        [Language.French]: [],
        [Language.Italian]: ['Buona notte'],
        [Language.German]: ['Guten Abend'],
        [Language.Russian]: ['Добрый вечер'],
    },
};

export const openers: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_OPENERS,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_OPENERS,
    [IncidentalCategory.Gender]: GENDERED_OPENERS,
};
