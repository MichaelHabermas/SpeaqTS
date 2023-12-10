import { Game } from '../ts/enums/Game';
import { Language } from '../ts/enums/Language';
import { GameLevels } from '../ts/types';

// TODO: move to outside database?
// Level number keys must be a string
export const language_levels: GameLevels = {
    [Game.MatchAndMemory]: {
        [Language.English]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: "It's ",
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: 'I want ',
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: "That's ",
                    post: '.',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'This is ',
                    post: '.',
                },
            ],
            '7': [{ pre: 'Do you have ', post: '?' }],
            '8': [{ pre: 'I would like ', post: '.' }],
            '9': [
                {
                    pre: 'Do you see ',
                    post: '?',
                },
            ],
            '10': [],
            '11': [
                {
                    pre: 'Is there ',
                    post: '?',
                },
            ],
            '12': [
                {
                    pre: 'Give me ',
                    post: '.',
                },
            ],
            '13': [
                {
                    pre: 'Pass me ',
                    post: '.',
                },
            ],
            '14': [
                {
                    pre: 'Hand me ',
                    post: '.',
                },
            ],
            '15': [],
            '16': [
                {
                    pre: 'Can you give me ',
                    post: '?',
                },
            ],
            '17': [
                {
                    pre: 'Can I have ',
                    post: '?',
                },
            ],
            '18': [
                {
                    pre: 'Let me have ',
                    post: '.',
                },
            ],
            '19': [
                {
                    pre: 'If you have ',
                    post: ', give it to me.',
                },
            ],
            '20': [],
            '21': [
                {
                    pre: 'If you see one, pass me ',
                    post: '.',
                },
            ],
            '22': [
                {
                    pre: 'Will you lend me ',
                    post: '?',
                },
            ],
            '23': [
                {
                    pre: "I think I'd like ",
                    post: '.',
                },
            ],
            '24': [
                {
                    pre: "I believe that there's ",
                    post: ' here somewhere...',
                },
            ],
            '25': [],
            '26': [
                {
                    pre: 'What about ',
                    post: '?',
                },
            ],
            '27': [
                {
                    pre: "Why haven't you given me ",
                    post: ', yet?',
                },
            ],
            '28': [
                {
                    pre: 'Can you see ',
                    post: '?',
                },
            ],
            '29': [
                {
                    pre: 'I see ',
                    post: '. Grab it, please.',
                },
            ],
            '30': [],
        },
        [Language.Spanish]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: 'Es ',
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: 'Quiero ',
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: 'Eso es ',
                    post: '.',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'Esto es ',
                    post: '.',
                },
            ],
            '7': [
                {
                    pre: '¿Tienes ',
                    post: '?',
                },
            ],
            '8': [
                {
                    pre: 'Quisiera ',
                    post: '.',
                },
            ],
            '9': [
                {
                    pre: '¿Ves ',
                    post: '?',
                },
            ],
            '10': [],
            '11': [
                {
                    pre: '¿Hay ',
                    post: '?',
                },
            ],
            '12': [
                {
                    pre: 'Dame ',
                    post: '.',
                },
            ],
            '13': [
                {
                    pre: 'Pasame ',
                    post: '.',
                },
            ],
            '14': [
                {
                    pre: 'Me puedes dar ',
                    post: '.',
                },
            ],
            '15': [],
            '16': [
                {
                    pre: '¿Me das ',
                    post: '?',
                },
            ],
            '17': [
                {
                    pre: 'Déjame tener ',
                    post: '.',
                },
            ],
            '18': [
                {
                    pre: 'Si tienes ',
                    post: ', dámelo.',
                },
            ],
            '19': [
                {
                    pre: 'Si ves alguno pasame ',
                    post: '.',
                },
            ],
            '20': [],
            '21': [
                {
                    pre: '¿Me prestarás ',
                    post: '?',
                },
            ],
        },
        [Language.French]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: 'Il est ',
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: "C'est ",
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: 'Je veux ',
                    post: '.',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'As-tu ',
                    post: ' ?',
                },
            ],
            '7': [
                {
                    pre: 'Avez-vous ',
                    post: ' ?',
                },
            ],
            '8': [
                {
                    pre: 'Je voudrais ',
                    post: ' ?',
                },
            ],
            '9': [
                {
                    pre: 'Vous voyez ',
                    post: ' ?',
                },
            ],
            '10': [],
            '11': [
                {
                    pre: 'Y a-t-il ',
                    post: ' ?',
                },
            ],
            '12': [
                {
                    pre: 'Passe moi ',
                    post: '.',
                },
            ],
            '13': [
                {
                    pre: 'Donne-moi ',
                    post: '.',
                },
            ],
            '14': [
                {
                    pre: 'Pouvez-vous me donner ',
                    post: ' ?',
                },
            ],
            '15': [],
            '16': [
                {
                    pre: 'Puis-je avoir ',
                    post: ' ?',
                },
            ],
            '17': [
                {
                    pre: 'Laisse moi avoir ',
                    post: '.',
                },
            ],
            '18': [
                {
                    pre: 'Si vous avez ',
                    post: ", donnez-le' moi.",
                },
            ],
            '19': [
                {
                    pre: 'Si vous en voyez un, passez-moi ',
                    post: '.',
                },
            ],
            '20': [],
            '21': [
                {
                    pre: 'Voulez-vous me prêter ',
                    post: ' ?',
                },
            ],
        },
        [Language.Italian]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: 'È ',
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: 'Voglio ',
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: 'Questa è ',
                    post: '.',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'Hai ',
                    post: '?',
                },
            ],
            '7': [
                {
                    pre: 'Vorrei ',
                    post: '.',
                },
            ],
            '8': [
                {
                    pre: 'Vedi ',
                    post: '?',
                },
            ],
            '9': [
                {
                    pre: "C'è ",
                    post: '?',
                },
            ],
            '10': [],
            '11': [
                {
                    pre: 'Dammi ',
                    post: '.',
                },
            ],
            '12': [
                {
                    pre: 'Passami ',
                    post: '.',
                },
            ],
            '13': [
                {
                    pre: 'Mi dai ',
                    post: '?',
                },
            ],
            '14': [
                {
                    pre: 'Posso avere ',
                    post: '?',
                },
            ],
            '15': [],
            '16': [
                {
                    pre: 'Se hai ',
                    post: ', dammela.',
                },
            ],
            '17': [
                {
                    pre: 'Se ne vedi uno, passami ',
                    post: '.',
                },
            ],
            '18': [
                {
                    pre: 'Mi presti ',
                    post: '?',
                },
            ],
        },
        [Language.German]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: 'Es ist ',
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: 'Ich will ',
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: 'Das ist ',
                    post: '.',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'Haben Sie ',
                    post: '?',
                },
            ],
            '7': [
                {
                    pre: 'Ich hätte gerne ',
                    post: '.',
                },
            ],
            '8': [
                {
                    pre: 'Sehen Sie ',
                    post: '?',
                },
            ],
            '9': [
                {
                    pre: 'Ist ',
                    post: ' vorhanden?',
                },
            ],
            '10': [],
            '11': [
                {
                    pre: 'Gib mir ',
                    post: '.',
                },
            ],
            '12': [
                {
                    pre: 'Geben Sie mir ',
                    post: '.',
                },
            ],
            '13': [
                {
                    pre: 'Können Sie mir ',
                    post: ' geben?',
                },
            ],
            '14': [
                {
                    pre: 'Kann ich ',
                    post: ' haben?',
                },
            ],
            '15': [],
            '16': [
                {
                    pre: 'Lass mich ',
                    post: ' haben.',
                },
            ],
            '17': [
                {
                    pre: 'Wenn du ',
                    post: ' hast, gib ihn mir.',
                },
            ],
            '18': [
                {
                    pre: 'Wenn du einen siehst, gib mir ',
                    post: '.',
                },
            ],
            '19': [
                {
                    pre: 'Leihst du mir ',
                    post: '?',
                },
            ],
            '20': [],
        },
        [Language.Russian]: {
            '1': [
                {
                    pre: '',
                    post: '',
                },
            ],
            '2': [
                {
                    pre: 'Это ',
                    post: '.',
                },
            ],
            '3': [
                {
                    pre: 'Я хочу ',
                    post: '.',
                },
            ],
            '4': [
                {
                    pre: 'У вас ',
                    post: '?',
                },
            ],
            '5': [],
            '6': [
                {
                    pre: 'Дайте мне ',
                    post: '.',
                },
            ],
            '7': [
                {
                    pre: 'У тебя есть ',
                    post: '?',
                },
            ],
            '8': [
                {
                    pre: 'Я хотел бы ',
                    post: '.',
                },
            ],
            '9': [
                {
                    pre: 'Мне нужен ',
                    post: '.',
                },
            ],
            '10': [],
        },
        // [Language.Korean]: {},
        // [Language.Mandarin]: {},
    },
    [Game.GoFish]: {
        [Language.English]: {},
        [Language.Spanish]: {},
        [Language.French]: {},
        [Language.Italian]: {},
        [Language.German]: {},
        [Language.Russian]: {},
        // [Language.Korean]: {},
        // [Language.Mandarin]: {},
    },
};
