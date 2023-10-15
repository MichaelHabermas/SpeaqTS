import { Game } from '../ts/enums/Game';
import { Language } from '../ts/enums/Language';
import { GameLevels } from '../ts/types';

// TODO: move to outside database?
export const languageLevels: GameLevels = {
    [Game.MatchAndMemory]: {
        [Language.English]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: "It's ",
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 1,
            },
            '3': {
                sentences: [
                    {
                        pre: 'I want ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 2,
            },
            '4': {
                sentences: [
                    {
                        pre: "That's ",
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 3,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'This is ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [{ pre: 'Do you have ', post: '?' }],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [{ pre: 'I would like ', post: '.' }],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: 'Do you see ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '11': {
                sentences: [
                    {
                        pre: 'Is there ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '12': {
                sentences: [
                    {
                        pre: 'Give me ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '13': {
                sentences: [
                    {
                        pre: 'Pass me ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '14': {
                sentences: [
                    {
                        pre: 'Hand me ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '15': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '16': {
                sentences: [
                    {
                        pre: 'Can you give me ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '17': {
                sentences: [
                    {
                        pre: 'Can I have ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '18': {
                sentences: [
                    {
                        pre: 'Let me have ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '19': {
                sentences: [
                    {
                        pre: 'If you have ',
                        post: ', give it to me.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '20': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '21': {
                sentences: [
                    {
                        pre: 'If you see one, pass me ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '22': {
                sentences: [
                    {
                        pre: 'Will you lend me ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '23': {
                sentences: [
                    {
                        pre: "I think I'd like ",
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '24': {
                sentences: [
                    {
                        pre: "I believe that there's ",
                        post: ' here somewhere...',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '25': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '26': {
                sentences: [
                    {
                        pre: 'What about ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '27': {
                sentences: [
                    {
                        pre: "Why haven't you given me ",
                        post: ', yet?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '28': {
                sentences: [
                    {
                        pre: 'Can you see ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '29': {
                sentences: [
                    {
                        pre: 'I see ',
                        post: '. Grab it, please.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '30': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
        },
        [Language.Spanish]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: 'Es ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '3': {
                sentences: [
                    {
                        pre: 'Quiero ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '4': {
                sentences: [
                    {
                        pre: 'Eso es ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'Esto es ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [
                    {
                        pre: '¿Tienes ',
                        post: '?',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [
                    {
                        pre: 'Quisiera ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: '¿Ves ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '11': {
                sentences: [
                    {
                        pre: '¿Hay ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '12': {
                sentences: [
                    {
                        pre: 'Dame ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '13': {
                sentences: [
                    {
                        pre: 'Pasame ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '14': {
                sentences: [
                    {
                        pre: 'Me puedes dar ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '15': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '16': {
                sentences: [
                    {
                        pre: '¿Me das ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '17': {
                sentences: [
                    {
                        pre: 'Déjame tener ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '18': {
                sentences: [
                    {
                        pre: 'Si tienes ',
                        post: ', dámelo.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '19': {
                sentences: [
                    {
                        pre: 'Si ves alguno pasame ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '20': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '21': {
                sentences: [
                    {
                        pre: '¿Me prestarás ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
        },
        [Language.French]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: 'Il est ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '3': {
                sentences: [
                    {
                        pre: "C'est ",
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '4': {
                sentences: [
                    {
                        pre: 'Je veux ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'As-tu ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [
                    {
                        pre: 'Avez-vous ',
                        post: ' ?',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [
                    {
                        pre: 'Je voudrais ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: 'Vous voyez ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '11': {
                sentences: [
                    {
                        pre: 'Y a-t-il ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '12': {
                sentences: [
                    {
                        pre: 'Passe moi ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '13': {
                sentences: [
                    {
                        pre: 'Donne-moi ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '14': {
                sentences: [
                    {
                        pre: 'Pouvez-vous me donner ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '15': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '16': {
                sentences: [
                    {
                        pre: 'Puis-je avoir ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '17': {
                sentences: [
                    {
                        pre: 'Laisse moi avoir ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '18': {
                sentences: [
                    {
                        pre: 'Si vous avez ',
                        post: ", donnez-le' moi.",
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '19': {
                sentences: [
                    {
                        pre: 'Si vous en voyez un, passez-moi ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '20': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '21': {
                sentences: [
                    {
                        pre: 'Voulez-vous me prêter ',
                        post: ' ?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
        },
        [Language.Italian]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: 'È ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '3': {
                sentences: [
                    {
                        pre: 'Voglio ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '4': {
                sentences: [
                    {
                        pre: 'Questa è ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'Hai ',
                        post: '?',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [
                    {
                        pre: 'Vorrei ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [
                    {
                        pre: 'Vedi ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: "C'è ",
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '11': {
                sentences: [
                    {
                        pre: 'Dammi ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '12': {
                sentences: [
                    {
                        pre: 'Passami ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '13': {
                sentences: [
                    {
                        pre: 'Mi dai ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '14': {
                sentences: [
                    {
                        pre: 'Posso avere ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '15': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '16': {
                sentences: [
                    {
                        pre: 'Se hai ',
                        post: ', dammela.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '17': {
                sentences: [
                    {
                        pre: 'Se ne vedi uno, passami ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '18': {
                sentences: [
                    {
                        pre: 'Mi presti ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
        },
        [Language.German]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: 'Es ist ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '3': {
                sentences: [
                    {
                        pre: 'Ich will ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '4': {
                sentences: [
                    {
                        pre: 'Das ist ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'Haben Sie ',
                        post: '?',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [
                    {
                        pre: 'Ich hätte gerne ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [
                    {
                        pre: 'Sehen Sie ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: 'Ist ',
                        post: ' vorhanden?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '11': {
                sentences: [
                    {
                        pre: 'Gib mir ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '12': {
                sentences: [
                    {
                        pre: 'Geben Sie mir ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '13': {
                sentences: [
                    {
                        pre: 'Können Sie mir ',
                        post: ' geben?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '14': {
                sentences: [
                    {
                        pre: 'Kann ich ',
                        post: ' haben?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '15': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '16': {
                sentences: [
                    {
                        pre: 'Lass mich ',
                        post: ' haben.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '17': {
                sentences: [
                    {
                        pre: 'Wenn du ',
                        post: ' hast, gib ihn mir.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '18': {
                sentences: [
                    {
                        pre: 'Wenn du einen siehst, gib mir ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '19': {
                sentences: [
                    {
                        pre: 'Leihst du mir ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '20': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
        },
        [Language.Russian]: {
            '1': {
                sentences: [
                    {
                        pre: '',
                        post: '',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '2': {
                sentences: [
                    {
                        pre: 'Это ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '3': {
                sentences: [
                    {
                        pre: 'Я хочу ',
                        post: '.',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '4': {
                sentences: [
                    {
                        pre: 'У вас ',
                        post: '?',
                    },
                ],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '5': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
            '6': {
                sentences: [
                    {
                        pre: 'Дайте мне ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '7': {
                sentences: [
                    {
                        pre: 'У тебя есть ',
                        post: '?',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '8': {
                sentences: [
                    {
                        pre: 'Я хотел бы ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '9': {
                sentences: [
                    {
                        pre: 'Мне нужен ',
                        post: '.',
                    },
                ],
                unlocked: false,
                completed: false,
                stars: 0,
            },
            '10': {
                sentences: [],
                unlocked: true,
                completed: false,
                stars: 0,
            },
        },
    },
    [Game.GoFish]: {
        [Language.English]: {},
        [Language.Spanish]: {},
        [Language.French]: {},
        [Language.Italian]: {},
        [Language.German]: {},
        [Language.Russian]: {},
    },
};
