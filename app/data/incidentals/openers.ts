import { GenderedIncidentals, GenderTarget, GeneralIncidentals, IIncidentals, IncidentalCategory, TimeOfDayIncidentals } from './types';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { TimeOfDay } from '../../utils/getTimeOfDay';

const a = [];

const GENERAL_OPENERS: GeneralIncidentals = {
    '1': {
        [Language.English]: ['Hi', 'Hello', 'How are you?', 'Hey!'],
        [Language.Spanish]: ['¡Hola!', '¿Cómo estás?', '¡Buenos días!', '¡Mucho gusto!', 'Buenas'],
        [Language.French]: ['Bonjour', 'Salut'],
        [Language.Italian]: ['Ciao', 'Buongiorno', 'Piacere', 'Pronto!'],
        [Language.German]: ['Hallo', 'Freut mich, Sie kennenzulernen'],
        [Language.Russian]: ['Здравствуйте', 'Привет', 'Как дела?'],
    },
    '2': {
        [Language.English]: ['Hey, how are you?', 'Are you ready?', 'How are you doing?', 'Hey there!', "I'm ready!", "Let's play!"],
        [Language.Spanish]: [
            '¿Cómo están?',
            '¿Cómo vas?',
            '¿Cómo va?',
            '¿Cómo te va?',
            '¿Qué tal?',
            '¿Qué pasa?',
            '¡Empecemos!',
            'Bienvenidos!',
        ],
        [Language.French]: ['Comment tu vas ?'],
        [Language.Italian]: ['Salve', 'Prego', 'Che piacere vederti!', 'Buona fortuna!'],
        [Language.German]: ['Wie geht es Ihnen?', 'Grüß dich'],
        [Language.Russian]: ['Здорово!', 'Погнали!'],
    },
    '3': {
        [Language.English]: [
            "What's happening?",
            'How have you been?',
            'Ready?',
            'Are you ready to play?',
            "Let's start!",
            "It's great to see you!",
            "How's it going?",
        ],
        [Language.Spanish]: [
            '¿Qué más?',
            '¿Dónde has estado?',
            '¿Qué me cuentas?',
            '¡Gusto en verte!',
            '¿Qué ha pasado de nuevo?',
            '¿Qué has hecho?',
            '¿Cómo está tu familia?',
            '¿Qué hay de nuevo?',
            'Hola, ¿qué hay?',
        ],
        [Language.French]: ['Bonsoir', 'Coucou', 'Ça roule ?', "Comment allez-vous aujourd'hui?"],
        [Language.Italian]: ['Come stai?', 'Come va?', 'Buon pomeriggio', 'Come stai?', 'Buongiorno a tutti'],
        [Language.German]: ['Servus!', 'Wie gehts?'],
        [Language.Russian]: ['Всё хорошо?', 'Приветствую!', 'Привет, кореш!'],
    },
    '4': {
        [Language.English]: [
            "What's up?",
            "Let's go!",
            "What's going on?",
            'Are you ready to start?',
            "I'm feeling lucky!",
            'Thanks for coming!',
            "I'm ready, are you?",
        ],
        [Language.Spanish]: [
            '¿Qué hubo?',
            '¡Venga!',
            '¡Mi casa es tu casa!',
            '¿Cómo te ha ido?',
            '¿Cómo has estado?',
            '¿Cómo van las cosas?',
            '¡Que tengas buen día!',
            '¡Tanto tiempo sin verte!',
            '¡Te deseamos lo mejor!',
            '¡Que gusto verte!',
            '¿Cómo les va?',
            '¡Hace tiempo que no te veo!',
            '¡Apuesto a que gano este!',
            'Gusto en verlo!',
            '¿Qué tal tu día?',
            '¿De dónde eres?',
        ],
        [Language.French]: ['Ça va ?', 'Comment allez-vous ?'],
        [Language.Italian]: ['Buonasera', 'Contento di vederti!', 'Tutto bene?', 'Buongiorno a te'],
        [Language.German]: ["Wie läuft's?"],
        [Language.Russian]: ['Ну привет!', 'Как жизнь?', 'Давно не виделись!', 'Здорово, земляк!', 'Ни пуха, ни пер'],
    },
} as const;

const GENDERED_OPENERS: GenderedIncidentals = {
    [GenderTarget.User]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [
                '¿Lista?',
                '¿Estás lista?',
                '¿Estás lista para jugar?',
                '¿Estas lista para empezar?',
                '¿Preparada?',
                '¿Estás preparada?',
            ],
            [Language.French]: [],
            [Language.Italian]: ['Buongiorno Signora', 'Buongiorno Signorina'],
            [Language.German]: [],
            [Language.Russian]: [],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [
                '¿Listo?',
                '¿Estás listo?',
                '¿Estás listo para jugar?',
                '¿Estas listo para empezar?',
                '¿Preparado?',
                '¿Estás preparado?',
            ],
            [Language.French]: [],
            [Language.Italian]: ['Buongiorno Signore'],
            [Language.German]: [],
            [Language.Russian]: [],
        },
    },
    [GenderTarget.Self]: {
        [Gender.Female]: {
            [Language.English]: [],
            [Language.Spanish]: [
                '¡Lista!',
                '¡Estoy lista!',
                'Estoy lista para jugar',
                'Estoy lista para empezar',
                '¡Preparada!',
                '¡Estoy preparada!',
            ],
            [Language.French]: ['Enchantée', 'Ravie de vous revoir'],
            [Language.Italian]: ['Contenta di vederti!', 'Buongiorno amore mia'],
            [Language.German]: [],
            [Language.Russian]: ['Радa Вас видеть', 'Радa тебя видеть!'],
        },
        [Gender.Male]: {
            [Language.English]: [],
            [Language.Spanish]: [
                '¡Listo!',
                '¡Estoy listo!',
                'Estoy listo para jugar',
                'Estoy listo para empezar',
                '¡Preparado!',
                '¡Estoy preparado!',
            ],
            [Language.French]: ['Enchanté', 'Ravi de vous revoir'],
            [Language.Italian]: ['Contento di vederti!', 'Buongiorno amore mio'],
            [Language.German]: [],
            [Language.Russian]: ['Рад Вас видеть', 'Рад тебя видеть!'],
        },
    },
} as const;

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
} as const;

export const openers: IIncidentals = {
    [IncidentalCategory.General]: GENERAL_OPENERS,
    [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_OPENERS,
    [IncidentalCategory.Gender]: GENDERED_OPENERS,
} as const;
