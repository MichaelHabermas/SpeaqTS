import { assets } from '../assets';
import { DeckName } from '../ts/enums/DeckName';
import { Game } from '../ts/enums/Game';
import { Gender } from '../ts/enums/Gender';
import { Language } from '../ts/enums/Language';
import { ICharacter } from '../ts/interfaces/ICharacter';
import { Decks, GameLevels } from '../ts/types';
import { PollyVoice } from '../utils/polly/PollyVoice';

const characters: ICharacter[] = [
    {
        id: 'Toby',
        name: {
            [Language.English]: 'Toby',
            [Language.Spanish]: 'José',
            [Language.French]: 'François',
            [Language.Italian]: 'Mattia',
            [Language.German]: 'Siegfried',
            [Language.Russian]: 'Борис',
        },
        image: assets.charBubbles.toby,
        gender: Gender.Male,
        voice: {
            [Language.English]: PollyVoice.Matthew,
            [Language.French]: PollyVoice.Remi,
            [Language.German]: PollyVoice.Hans,
            [Language.Italian]: PollyVoice.Giorgio,
            [Language.Russian]: PollyVoice.Maxim,
            [Language.Spanish]: PollyVoice.Pedro,
        }
    },
    {
        id: 'Sasha',
        name: {
            [Language.English]: 'Sasha',
            [Language.Spanish]: 'Guadalupe',
            [Language.French]: 'Sacha',
            [Language.Italian]: 'Francesca',
            [Language.German]: 'Zelda',
            [Language.Russian]: 'Наташа',
        },
        image: assets.charBubbles.sasha,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Kendra,
            [Language.French]: PollyVoice.Lea,
            [Language.German]: PollyVoice.Vicki,
            [Language.Italian]: PollyVoice.Carla,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Mia,
        }
    },
    {
        id: 'Steven',
        name: {
            [Language.English]: 'Steven',
            [Language.Spanish]: 'Manuel',
            [Language.French]: 'Pierre',
            [Language.Italian]: 'Giovanni',
            [Language.German]: 'Jürgen',
            [Language.Russian]: 'Гриша',
        },
        image: assets.charBubbles.steven,
        gender: Gender.Male,
        voice: {
            [Language.English]: PollyVoice.Stephen,
            [Language.French]: PollyVoice.Mathieu,
            [Language.German]: PollyVoice.Daniel,
            [Language.Italian]: PollyVoice.Adriano,
            [Language.Russian]: PollyVoice.Maxim,
            [Language.Spanish]: PollyVoice.Andres,
        }
    },
    {
        id: 'Andrea',
        name: {
            [Language.English]: 'Andrea',
            [Language.Spanish]: 'Andrea',
            [Language.French]: 'Amélie',
            [Language.Italian]: 'Bella',
            [Language.German]: 'Hilde',
            [Language.Russian]: 'Anastassia',
        },
        image: assets.charBubbles.andrea,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Kimberly,
            [Language.French]: PollyVoice.Celine,
            [Language.German]: PollyVoice.Marlene,
            [Language.Italian]: PollyVoice.Bianca,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Lupe,
        }
    },
    {
        id: 'Jessica',
        name: {
            [Language.English]: 'Jessica',
            [Language.Spanish]: 'Lucia',
            [Language.French]: 'Camille',
            [Language.Italian]: 'Giorgia',
            [Language.German]: 'Gretchen',
            [Language.Russian]: 'Оксана',
        },
        image: assets.charBubbles.jessica,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Joanna,
            [Language.French]: PollyVoice.Lea,
            [Language.German]: PollyVoice.Hannah,
            [Language.Italian]: PollyVoice.Bianca,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Penelope,
        }
    },
];

// TODO: move to outside database?
const decks: Decks = {
    [DeckName.Food1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.food1.bread,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a loaf of bread',
                    [Language.Spanish]: 'una barra de pan',
                    [Language.French]: 'une pâte de pain',
                    [Language.Italian]: 'una fetta di pane',
                    [Language.German]: 'ein Teig',
                    [Language.Russian]: 'буханка хлеба',
                    // chinese: '一块面包',
                    // korean: '빵',
                    // swedish: 'ett bröd',
                    // japanese: 'パン',
                    // dutch: 'een broodje',
                    // portuguese: 'uma porção de pão',
                    // polish: 'ciasto',
                    // danish: 'et brød',
                    // hungarian: 'egy hús',
                    // norwegian: 'et brød',
                    // finnish: 'ruoka',
                    // turkish: 'bir çay',
                    // czech: 'pán',
                    // slovak: 'pán',
                    // estonian: 'päevapuu',
                    // latvian: 'pieno',
                    // lithuanian: 'pienas',
                    // greek: 'άλλο σπασμένο παν',
                    // bulgarian: 'пица',
                    // malay: 'puding',
                    // vietnamese: 'bánh mì',
                    // thai: 'กล้วย',
                    // indonesian: 'puding',
                    // tagalog: 'pudings',
                    // filipino: 'pudings',
                    // arabic: 'طبقة',
                    // bengali: 'পাউন্ড',
                },
            },
            {
                id: '2',
                image: assets.cards.food1.cheese,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a piece of cheese',
                    [Language.Spanish]: 'un pedazo de queso',
                    [Language.French]: 'un morceau de fromage',
                    [Language.Italian]: 'una fetta di formaggio',
                    [Language.German]: 'ein Stück Käse',
                    [Language.Russian]: 'кусок сыра',
                },
            },
            {
                id: '3',
                image: assets.cards.food1.chicken,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a piece of chicken',
                    [Language.Spanish]: 'un trozo de pollo',
                    [Language.French]: 'un morceau de poulet',
                    [Language.Italian]: 'una fetta di pollo',
                    [Language.German]: 'ein Stück Käse',
                    [Language.Russian]: 'кусок сыра',
                },
            },
            {
                id: '4',
                image: assets.cards.food1.coffee,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a cup of coffee',
                    [Language.Spanish]: 'una taza de café',
                    [Language.French]: 'une tasse de café',
                    [Language.Italian]: 'una tazza di caffè',
                    [Language.German]: 'ein Tasse Kaffee',
                    [Language.Russian]: 'купочка кофе',
                },
            },
            {
                id: '5',
                image: assets.cards.food1.egg,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an egg',
                    [Language.Spanish]: 'un huevo',
                    [Language.French]: 'un oeuf',
                    [Language.Italian]: 'un uovo',
                    [Language.German]: 'ein Ei',
                    [Language.Russian]: 'яйцо',
                },
            },
            {
                id: '6',
                image: assets.cards.food1.fish,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a piece of fish',
                    [Language.Spanish]: 'un trozo de pescado',
                    [Language.French]: 'un morceau de poisson',
                    [Language.Italian]: 'una fetta di pesce',
                    [Language.German]: 'ein Stück Fisch',
                    [Language.Russian]: 'кусок рыбы',
                },
            },
            {
                id: '7',
                isFlipped: false,
                image: assets.cards.food1.meat,
                languages: {
                    [Language.English]: 'a piece of meat',
                    [Language.Spanish]: 'un trozo de carne',
                    [Language.French]: 'un morceau de viande',
                    [Language.Italian]: 'una fetta di carne',
                    [Language.German]: 'ein Stück Fleisch',
                    [Language.Russian]: 'кусок мяса',
                },
            },
            {
                id: '8',
                isFlipped: false,
                image: assets.cards.food1.milk,
                languages: {
                    [Language.English]: 'a glass of milk',
                    [Language.Spanish]: 'una copa de leche',
                    [Language.French]: 'un verre de lait',
                    [Language.Italian]: 'una tazza di latte',
                    [Language.German]: 'ein Glas Milch',
                    [Language.Russian]: 'стакан с молоком',
                },
            },
            {
                id: '9',
                isFlipped: false,
                image: assets.cards.food1.rice,
                languages: {
                    [Language.English]: 'a bowl of rice',
                    [Language.Spanish]: 'una cesta de arroz',
                    [Language.French]: 'un plat de riz',
                    [Language.Italian]: 'una fetta di riso',
                    [Language.German]: 'ein Stück Reis',
                    [Language.Russian]: 'кусок риса',
                },
            },
            {
                id: '10',
                isFlipped: false,
                image: assets.cards.food1.tea,
                languages: {
                    [Language.English]: 'a cup of tea',
                    [Language.Spanish]: 'una taza de té',
                    [Language.French]: 'une tasse de thé',
                    [Language.Italian]: 'una tazza di tè',
                    [Language.German]: 'ein Tasse Tee',
                    [Language.Russian]: 'купочка чая',
                },
            },
            {
                id: '11',
                isFlipped: false,
                image: assets.cards.food1.vegetables,
                languages: {
                    [Language.English]: 'a bunch of vegetables',
                    [Language.Spanish]: 'un trozo de verduras',
                    [Language.French]: 'un morceau de légumes',
                    [Language.Italian]: 'una fetta di verdure',
                    [Language.German]: 'ein Stück Gemüse',
                    [Language.Russian]: 'кусок овощей',
                },
            },
            {
                id: '12',
                image: assets.cards.food1.water,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a glass of water',
                    [Language.Spanish]: 'una copa de agua',
                    [Language.French]: "un verre d'eau",
                    [Language.Italian]: 'una tazza di acqua',
                    [Language.German]: 'ein Glas Wasser',
                    [Language.Russian]: 'стакан с водой',
                },
            },
        ],
    },
    [DeckName.Feelings1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.feelings1.angry,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an angry man',
                    [Language.Spanish]: 'un hombre enojado',
                    [Language.French]: 'un homme en colère',
                    [Language.Italian]: 'un uomo arrabbiato',
                    [Language.German]: 'ein wütender Mann',
                    [Language.Russian]: 'злой человек',
                },
            },
            {
                id: '2',
                image: assets.cards.feelings1.confident,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a confident man',
                    [Language.Spanish]: 'un hombre seguro',
                    [Language.French]: 'un homme confiant',
                    [Language.Italian]: 'un uomo fiducioso',
                    [Language.German]: 'ein selbstbewusster Mann',
                    [Language.Russian]: 'уверенный в себе человек',
                },
            },
            {
                id: '3',
                image: assets.cards.feelings1.confused,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a confused man',
                    [Language.Spanish]: 'un hombre confundido',
                    [Language.French]: 'un homme confus',
                    [Language.Italian]: 'un uomo confuso',
                    [Language.German]: 'ein verwirrter Mann',
                    [Language.Russian]: 'смущенный человек',
                },
            },
            {
                id: '4',
                image: assets.cards.feelings1.embarrassed,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an embarrassed man',
                    [Language.Spanish]: 'un hombre confundido',
                    [Language.French]: 'un homme embarrassé',
                    [Language.Italian]: 'un uomo imbarazzato',
                    [Language.German]: 'ein verlegener Mann',
                    [Language.Russian]: 'смущенный человек',
                },
            },
            {
                id: '5',
                image: assets.cards.feelings1.frightened,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a frightened man',
                    [Language.Spanish]: 'un hombre asustado',
                    [Language.French]: 'un homme effrayé',
                    [Language.Italian]: 'un uomo spaventato',
                    [Language.German]: 'ein verängstigter Mann',
                    [Language.Russian]: 'напуганный человек',
                },
            },
            {
                id: '6',
                image: assets.cards.feelings1.guilty,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a guilty man',
                    [Language.Spanish]: 'un hombre culpable',
                    [Language.French]: 'un homme coupable',
                    [Language.Italian]: 'un uomo colpevole',
                    [Language.German]: 'ein schuldiger Mann',
                    [Language.Russian]: 'виновный человек',
                },
            },
            {
                id: '7',
                image: assets.cards.feelings1.happy,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a happy man',
                    [Language.Spanish]: 'un hombre feliz',
                    [Language.French]: 'un homme heureux',
                    [Language.Italian]: 'un uomo felice',
                    [Language.German]: 'ein glücklicher Mann',
                    [Language.Russian]: 'счастливый человек',
                },
            },
            {
                id: '8',
                image: assets.cards.feelings1.sad,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a sad man',
                    [Language.Spanish]: 'un hombre triste',
                    [Language.French]: 'un homme triste',
                    [Language.Italian]: 'un uomo triste',
                    [Language.German]: 'ein trauriger Mann',
                    [Language.Russian]: 'грустный человек',
                },
            },
            {
                id: '9',
                image: assets.cards.feelings1.shy,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a shy man',
                    [Language.Spanish]: 'un hombre tímido',
                    [Language.French]: 'un homme timide',
                    [Language.Italian]: 'un uomo timido',
                    [Language.German]: 'ein schüchterner Mann',
                    [Language.Russian]: 'застенчивый мужчина',
                },
            },
            {
                id: '10',
                image: assets.cards.feelings1.surprised,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a surprised man',
                    [Language.Spanish]: 'un hombre sorprendido',
                    [Language.French]: 'un homme surpris',
                    [Language.Italian]: 'un uomo sorpreso',
                    [Language.German]: 'ein überraschter Mann',
                    [Language.Russian]: 'удивленный человек',
                },
            },
            {
                id: '11',
                image: assets.cards.feelings1.suspicious,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a suspicious man',
                    [Language.Spanish]: 'un hombre sospechoso',
                    [Language.French]: 'un homme suspect',
                    [Language.Italian]: 'un uomo sospettoso',
                    [Language.German]: 'ein misstrauischer Mann',
                    [Language.Russian]: 'подозрительный человек',
                },
            },
            {
                id: '12',
                image: assets.cards.feelings1.tired,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a tired man',
                    [Language.Spanish]: 'un hombre cansado',
                    [Language.French]: 'un homme fatigué',
                    [Language.Italian]: 'un uomo stanco',
                    [Language.German]: 'ein müder Mann',
                    [Language.Russian]: 'уставший человек',
                },
            },
        ],
    },
    [DeckName.Numbers1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.numbers1.card_0,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a zero',
                    [Language.Spanish]: 'uno cero',
                    [Language.French]: 'un zéro',
                    [Language.Italian]: 'un zero',
                    [Language.German]: 'eins null',
                    [Language.Russian]: 'ноль',
                },
            },
            {
                id: '2',
                image: assets.cards.numbers1.card_1,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a one',
                    [Language.Spanish]: 'uno uno',
                    [Language.French]: 'un un',
                    [Language.Italian]: 'un uno',
                    [Language.German]: 'eins eins',
                    [Language.Russian]: 'один',
                },
            },
            {
                id: '3',
                image: assets.cards.numbers1.card_2,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a two',
                    [Language.Spanish]: 'uno dos',
                    [Language.French]: 'un deux',
                    [Language.Italian]: 'un due',
                    [Language.German]: 'eins zwei',
                    [Language.Russian]: 'два',
                },
            },
            {
                id: '4',
                image: assets.cards.numbers1.card_3,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a three',
                    [Language.Spanish]: 'uno tres',
                    [Language.French]: 'un trois',
                    [Language.Italian]: 'un tre',
                    [Language.German]: 'eins drei',
                    [Language.Russian]: 'три',
                },
            },
            {
                id: '5',
                image: assets.cards.numbers1.card_4,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a four',
                    [Language.Spanish]: 'uno cuatro',
                    [Language.French]: 'un quatre',
                    [Language.Italian]: 'un quattro',
                    [Language.German]: 'eins vier',
                    [Language.Russian]: 'четыре',
                },
            },
            {
                id: '6',
                image: assets.cards.numbers1.card_5,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a five',
                    [Language.Spanish]: 'uno cinco',
                    [Language.French]: 'un cinq',
                    [Language.Italian]: 'un cinque',
                    [Language.German]: 'eins fünf',
                    [Language.Russian]: 'пять',
                },
            },
            {
                id: '7',
                image: assets.cards.numbers1.card_6,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a six',
                    [Language.Spanish]: 'uno seis',
                    [Language.French]: 'un six',
                    [Language.Italian]: 'un sei',
                    [Language.German]: 'eins sechs',
                    [Language.Russian]: 'шесть',
                },
            },
            {
                id: '8',
                image: assets.cards.numbers1.card_7,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a seven',
                    [Language.Spanish]: 'uno siete',
                    [Language.French]: 'un sept',
                    [Language.Italian]: 'un sette',
                    [Language.German]: 'eins sieben',
                    [Language.Russian]: 'семь',
                },
            },
            {
                id: '9',
                image: assets.cards.numbers1.card_8,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an eight',
                    [Language.Spanish]: 'uno ocho',
                    [Language.French]: 'un huit',
                    [Language.Italian]: 'un otto',
                    [Language.German]: 'eins acht',
                    [Language.Russian]: 'восемь',
                },
            },
            {
                id: '10',
                image: assets.cards.numbers1.card_9,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a nine',
                    [Language.Spanish]: 'uno nueve',
                    [Language.French]: 'un neuf',
                    [Language.Italian]: 'un nove',
                    [Language.German]: 'eins neun',
                    [Language.Russian]: 'девять',
                },
            },
            {
                id: '11',
                image: assets.cards.numbers1.card_10,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ten',
                    [Language.Spanish]: 'uno diez',
                    [Language.French]: 'un dix',
                    [Language.Italian]: 'un dieci',
                    [Language.German]: 'eins zehn',
                    [Language.Russian]: 'десять',
                },
            },
            {
                id: '12',
                image: assets.cards.numbers1.card_11,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an eleven',
                    [Language.Spanish]: 'uno once',
                    [Language.French]: 'un onze',
                    [Language.Italian]: 'un undici',
                    [Language.German]: 'eins elf',
                    [Language.Russian]: 'одиннадцать',
                },
            },
        ],
    },
    [DeckName.Numbers2]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.numbers2.card_11,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an eleven',
                    [Language.Spanish]: 'uno once',
                    [Language.French]: 'un onze',
                    [Language.Italian]: 'un undici',
                    [Language.German]: 'eins elf',
                    [Language.Russian]: 'одиннадцать',
                },
            },
            {
                id: '2',
                image: assets.cards.numbers2.card_12,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a twelve',
                    [Language.Spanish]: 'uno doce',
                    [Language.French]: 'un douze',
                    [Language.Italian]: 'un dodici',
                    [Language.German]: 'eins zwölf',
                    [Language.Russian]: 'двенадцать',
                },
            },
            {
                id: '3',
                image: assets.cards.numbers2.card_13,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a thirteen',
                    [Language.Spanish]: 'uno trece',
                    [Language.French]: 'un treize',
                    [Language.Italian]: 'un tretti',
                    [Language.German]: 'eins dreizehn',
                    [Language.Russian]: 'тринадцать',
                },
            },
            {
                id: '4',
                image: assets.cards.numbers2.card_14,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a fourteen',
                    [Language.Spanish]: 'uno catorce',
                    [Language.French]: 'un quatorze',
                    [Language.Italian]: 'un quattordici',
                    [Language.German]: 'eins vierzehn',
                    [Language.Russian]: 'четырнадцать',
                },
            },
            {
                id: '5',
                image: assets.cards.numbers2.card_15,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a fifteen',
                    [Language.Spanish]: 'uno quince',
                    [Language.French]: 'un quinze',
                    [Language.Italian]: 'un quindici',
                    [Language.German]: 'eins fünfzehn',
                    [Language.Russian]: 'пятнадцать',
                },
            },
            {
                id: '6',
                image: assets.cards.numbers2.card_16,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a sixteen',
                    [Language.Spanish]: 'uno dieciséis',
                    [Language.French]: 'un seize',
                    [Language.Italian]: 'un sedici',
                    [Language.German]: 'eins sechzehn',
                    [Language.Russian]: 'шестнадцать',
                },
            },
            {
                id: '7',
                image: assets.cards.numbers2.card_17,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a seventeen',
                    [Language.Spanish]: 'uno diecisiete',
                    [Language.French]: 'un dix-sept',
                    [Language.Italian]: 'un diciassette',
                    [Language.German]: 'eins siebzehn',
                    [Language.Russian]: 'семнадцать',
                },
            },
            {
                id: '8',
                image: assets.cards.numbers2.card_18,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an eighteen',
                    [Language.Spanish]: 'uno dieciocho',
                    [Language.French]: 'un dix-huit',
                    [Language.Italian]: 'un diciotto',
                    [Language.German]: 'eins achtzehn',
                    [Language.Russian]: 'восемнадцать',
                },
            },
            {
                id: '9',
                image: assets.cards.numbers2.card_19,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an nineteen',
                    [Language.Spanish]: 'uno diecinueve',
                    [Language.French]: 'un dix-neuf',
                    [Language.Italian]: 'un diciannove',
                    [Language.German]: 'eins neunzehn',
                    [Language.Russian]: 'девятнадцать',
                },
            },
            {
                id: '10',
                image: assets.cards.numbers2.card_20,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a twenty',
                    [Language.Spanish]: 'uno veinte',
                    [Language.French]: 'un vingt',
                    [Language.Italian]: 'un venti',
                    [Language.German]: 'eins zwanzig',
                    [Language.Russian]: 'двадцать',
                },
            },
            {
                id: '11',
                image: assets.cards.numbers2.card_21,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a twenty-one',
                    [Language.Spanish]: 'uno veintiuno',
                    [Language.French]: 'un vingt-et-un',
                    [Language.Italian]: 'un ventuno',
                    [Language.German]: 'eins einundzwanzig',
                    [Language.Russian]: 'двадцать один',
                },
            },
            {
                id: '12',
                image: assets.cards.numbers2.card_22,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an twenty-two',
                    [Language.Spanish]: 'uno veintidós',
                    [Language.French]: 'un vingt-deux',
                    [Language.Italian]: 'un ventidue',
                    [Language.German]: 'eins zweiundzwanzig',
                    [Language.Russian]: 'двадцать два',
                },
            },
        ],
    },
    [DeckName.Numbers3]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.numbers3.card_10,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ten',
                    [Language.Spanish]: 'un diez',
                    [Language.French]: 'un dix',
                    [Language.Italian]: 'un dieci',
                    [Language.German]: 'eins zehn',
                    [Language.Russian]: 'десять',
                },
            },
            {
                id: '2',
                image: assets.cards.numbers3.card_20,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a twenty',
                    [Language.Spanish]: 'un veinte',
                    [Language.French]: 'un vingt',
                    [Language.Italian]: 'un venti',
                    [Language.German]: 'eins zwanzig',
                    [Language.Russian]: 'двадцать',
                },
            },
            {
                id: '3',
                image: assets.cards.numbers3.card_30,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a thirty',
                    [Language.Spanish]: 'un treinta',
                    [Language.French]: 'un trente',
                    [Language.Italian]: 'un trenta',
                    [Language.German]: 'eins dreißig',
                    [Language.Russian]: 'тридцать',
                },
            },
            {
                id: '4',
                image: assets.cards.numbers3.card_40,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a fourty',
                    [Language.Spanish]: 'un cuarenta',
                    [Language.French]: 'un quarante',
                    [Language.Italian]: 'un quaranta',
                    [Language.German]: 'eins vierzig',
                    [Language.Russian]: 'сорок',
                },
            },
            {
                id: '5',
                image: assets.cards.numbers3.card_50,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a fifty',
                    [Language.Spanish]: 'un cincuenta',
                    [Language.French]: 'un cinquante',
                    [Language.Italian]: 'un cinquanta',
                    [Language.German]: 'eins fünfzig',
                    [Language.Russian]: 'пятьдесят',
                },
            },
            {
                id: '6',
                image: assets.cards.numbers3.card_60,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a sixty',
                    [Language.Spanish]: 'un sesenta',
                    [Language.French]: 'un soixante',
                    [Language.Italian]: 'un sessanta',
                    [Language.German]: 'eins sechzig',
                    [Language.Russian]: 'шестьдесят',
                },
            },
            {
                id: '7',
                image: assets.cards.numbers3.card_70,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a seventy',
                    [Language.Spanish]: 'un setenta',
                    [Language.French]: 'un soixante-dix',
                    [Language.Italian]: 'un settanta',
                    [Language.German]: 'eins siebzig',
                    [Language.Russian]: 'семьдесят',
                },
            },
            {
                id: '8',
                image: assets.cards.numbers3.card_80,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an eighty',
                    [Language.Spanish]: 'un ochenta',
                    [Language.French]: 'un quatre-vingt',
                    [Language.Italian]: 'un ottanta',
                    [Language.German]: 'eins achtzig',
                    [Language.Russian]: 'восемьдесят',
                },
            },
            {
                id: '9',
                image: assets.cards.numbers3.card_90,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an ninety',
                    [Language.Spanish]: 'un noventa',
                    [Language.French]: 'un quatre-vingt-dix',
                    [Language.Italian]: 'un novanta',
                    [Language.German]: 'eins neunzig',
                    [Language.Russian]: 'девяносто',
                },
            },
            {
                id: '10',
                image: assets.cards.numbers3.card_100,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a hundred',
                    [Language.Spanish]: 'un cien',
                    [Language.French]: 'un cent',
                    [Language.Italian]: 'un cento',
                    [Language.German]: 'eins hundert',
                    [Language.Russian]: 'сто',
                },
            },
            {
                id: '11',
                image: assets.cards.numbers3.card_1000,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a thousand',
                    [Language.Spanish]: 'un mil',
                    [Language.French]: 'un mille',
                    [Language.Italian]: 'un mille',
                    [Language.German]: 'eins tausend',
                    [Language.Russian]: 'тысяча',
                },
            },
            {
                id: '12',
                image: assets.cards.numbers3.card_10000,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ten thousand',
                    [Language.Spanish]: 'un diez mil',
                    [Language.French]: 'un dix mille',
                    [Language.Italian]: 'un dieci mille',
                    [Language.German]: 'eins zehn-tausend',
                    [Language.Russian]: 'десять тысяч',
                },
            },
        ],
    },
    [DeckName.ShapesAndColors1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.shapesAndColors1.greyArrow,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a grey arrow',
                    [Language.Spanish]: 'una flecha gris',
                    [Language.French]: 'une flèche grise',
                    [Language.Italian]: 'una freccia grigia',
                    [Language.German]: 'eine graue Pfeil',
                    [Language.Russian]: 'серая стрелка',
                },
            },
            {
                id: '2',
                image: assets.cards.shapesAndColors1.blueCircle,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a blue circle',
                    [Language.Spanish]: 'un círculo azul',
                    [Language.French]: 'un cercle bleu',
                    [Language.Italian]: 'un cerchio blu',
                    [Language.German]: 'ein blauer Kreis',
                    [Language.Russian]: 'синий круг',
                },
            },
            {
                id: '3',
                image: assets.cards.shapesAndColors1.brownCone,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a brown cone',
                    [Language.Spanish]: 'un cono marrón',
                    [Language.French]: 'un cône marron',
                    [Language.Italian]: 'un cono marrone',
                    [Language.German]: 'ein braunes Kegel',
                    [Language.Russian]: 'конус бурый',
                },
            },
            {
                id: '4',
                image: assets.cards.shapesAndColors1.pinkCrescent,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a pink crescent',
                    [Language.Spanish]: 'un creciente rosa',
                    [Language.French]: 'un crecrescent rose',
                    [Language.Italian]: 'un crecenete rosa',
                    [Language.German]: 'ein rosa Zwischenkreis',
                    [Language.Russian]: 'розовый крест',
                },
            },
            {
                id: '5',
                image: assets.cards.shapesAndColors1.greenCylinder,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a green cylinder',
                    [Language.Spanish]: 'un cilindro verde',
                    [Language.French]: 'un cylindre vert',
                    [Language.Italian]: 'un cilindro verde',
                    [Language.German]: 'ein grüner Zylinder',
                    [Language.Russian]: 'зеленый цилиндр',
                },
            },
            {
                id: '6',
                image: assets.cards.shapesAndColors1.purpleCube,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a purple cube',
                    [Language.Spanish]: 'un cubo morado',
                    [Language.French]: 'un cube violet',
                    [Language.Italian]: 'un cubo viola',
                    [Language.German]: 'ein violettes Würfel',
                    [Language.Russian]: 'фиолетовый куб',
                },
            },
            {
                id: '7',
                image: assets.cards.shapesAndColors1.blackLine,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a black line',
                    [Language.Spanish]: 'una línea negra',
                    [Language.French]: 'une ligne noire',
                    [Language.Italian]: 'una linea nera',
                    [Language.German]: 'eine schwarze Linie',
                    [Language.Russian]: 'черная линия',
                },
            },
            {
                id: '8',
                image: assets.cards.shapesAndColors1.whiteOval,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a white oval',
                    [Language.Spanish]: 'un óvalo blanco',
                    [Language.French]: 'un ovale blanc',
                    [Language.Italian]: 'un ovale bianco',
                    [Language.German]: 'ein weißes Oval',
                    [Language.Russian]: 'белый овал',
                },
            },
            {
                id: '9',
                image: assets.cards.shapesAndColors1.rainbowRectangle,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a rainbow rectangle',
                    [Language.Spanish]: 'un rectángulo de arcoiris',
                    [Language.French]: 'un rectangle arc-en-ciel',
                    [Language.Italian]: 'un rettangolo arcobaleno',
                    [Language.German]: 'ein Regenbogenrechteck',
                    [Language.Russian]: 'прямоугольник с небесами',
                },
            },
            {
                id: '10',
                image: assets.cards.shapesAndColors1.orangeSphere,
                isFlipped: false,
                languages: {
                    [Language.English]: 'an orange sphere',
                    [Language.Spanish]: 'una esfera naranja',
                    [Language.French]: 'une sphère orange',
                    [Language.Italian]: 'una sfera arancione',
                    [Language.German]: 'eine orange-Kugel',
                    [Language.Russian]: 'оранжевая сфера',
                },
            },
            {
                id: '11',
                image: assets.cards.shapesAndColors1.redSquare,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a red square',
                    [Language.Spanish]: 'un cuadrado rojo',
                    [Language.French]: 'un carré rouge',
                    [Language.Italian]: 'un quadrato rosso',
                    [Language.German]: 'ein rotes Quadrat',
                    [Language.Russian]: 'красный квадрат',
                },
            },
            {
                id: '12',
                image: assets.cards.shapesAndColors1.yellowTriangle,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a yellow triangle',
                    [Language.Spanish]: 'un triángulo amarillo',
                    [Language.French]: 'un triangle jaune',
                    [Language.Italian]: 'un triangolo giallo',
                    [Language.German]: 'ein gelbes Dreieck',
                    [Language.Russian]: 'желтый треугольник',
                },
            },
        ],
    },
    [DeckName.Prepositions1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.prepositions1.above,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball above a box',
                    [Language.Spanish]: 'una bola encima de una caja',
                    [Language.French]: "un ballon au-dessus d'une boîte",
                    [Language.Italian]: 'una pallina sopra una scatola',
                    [Language.German]: 'ein Ball über eine Kiste',
                    [Language.Russian]: 'мяч над коробкой',
                },
            },
            {
                id: '2',
                image: assets.cards.prepositions1.behind,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball behind a box',
                    [Language.Spanish]: 'una bola detrás de una caja',
                    [Language.French]: 'un ballon derrière une boîte',
                    [Language.Italian]: 'una pallina dietro una scatola',
                    [Language.German]: 'ein Ball hinter einer Kiste',
                    [Language.Russian]: 'мяч позади коробки',
                },
            },
            {
                id: '3',
                image: assets.cards.prepositions1.below,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball below a box',
                    [Language.Spanish]: 'una bola debajo de una caja',
                    [Language.French]: 'un ballon sous une boîte',
                    [Language.Italian]: 'una pallina sotto una scatola',
                    [Language.German]: 'ein Ball unter einer Kiste',
                    [Language.Russian]: 'мяч под коробкой',
                },
            },
            {
                id: '4',
                image: assets.cards.prepositions1.between,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball between boxes',
                    [Language.Spanish]: 'una bola entre cajas',
                    [Language.French]: 'un ballon entre des boîtes',
                    [Language.Italian]: 'una pallina tra scatole',
                    [Language.German]: 'ein Ball zwischen Kisten',
                    [Language.Russian]: 'мяч между коробками',
                },
            },
            {
                id: '5',
                image: assets.cards.prepositions1.far,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball far from a box',
                    [Language.Spanish]: 'una bola lejos de una caja',
                    [Language.French]: "un ballon loin d'une boîte",
                    [Language.Italian]: 'una pallina lontana da una scatola',
                    [Language.German]: 'ein Ball weit von einer Kiste',
                    [Language.Russian]: 'мяч далеко от коробки',
                },
            },
            {
                id: '6',
                image: assets.cards.prepositions1.in_front,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball in front of a box',
                    [Language.Spanish]: 'una bola delante de una caja',
                    [Language.French]: 'un ballon devant une boîte',
                    [Language.Italian]: 'una pallina in primo piano',
                    [Language.German]: 'ein Ball vor einer Kiste',
                    [Language.Russian]: 'мяч перед коробкой',
                },
            },
            {
                id: '7',
                image: assets.cards.prepositions1.inside,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball in a box',
                    [Language.Spanish]: 'una bola en una caja',
                    [Language.French]: 'un ballon dans une boîte',
                    [Language.Italian]: 'una pallina in una scatola',
                    [Language.German]: 'ein Ball in einer Kiste',
                    [Language.Russian]: 'мяч в коробке',
                },
            },
            {
                id: '8',
                image: assets.cards.prepositions1.near,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball near a box',
                    [Language.Spanish]: 'una bola cerca de una caja',
                    [Language.French]: "un ballon près d'une boîte",
                    [Language.Italian]: 'una pallina vicino a una scatola',
                    [Language.German]: 'ein Ball in der Nähe einer Kiste',
                    [Language.Russian]: 'мяч в пределах коробки',
                },
            },
            {
                id: '9',
                image: assets.cards.prepositions1.next_to,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball next to a box',
                    [Language.Spanish]: 'una bola al lado de una caja',
                    [Language.French]: "un ballon à côté d'une boîte",
                    [Language.Italian]: 'una pallina accanto a una scatola',
                    [Language.German]: 'ein Ball neben einer Kiste',
                    [Language.Russian]: 'мяч по боку коробки',
                },
            },
            {
                id: '10',
                image: assets.cards.prepositions1.on,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball on a box',
                    [Language.Spanish]: 'una bola sobre una caja',
                    [Language.French]: 'un ballon sur une boîte',
                    [Language.Italian]: 'una pallina sopra una scatola',
                    [Language.German]: 'ein Ball auf einer Kiste',
                    [Language.Russian]: 'мяч на коробке',
                },
            },
            {
                id: '11',
                image: assets.cards.prepositions1.surrounded_by,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball surrounded by boxes',
                    [Language.Spanish]: 'una bola rodeando por cajas',
                    [Language.French]: 'un ballon entouré de boîtes',
                    [Language.Italian]: 'una pallina circondata da scatole',
                    [Language.German]: 'ein Ball um Kisten',
                    [Language.Russian]: 'мяч окруженный коробками',
                },
            },
            {
                id: '12',
                image: assets.cards.prepositions1.under,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a ball under a box',
                    [Language.Spanish]: 'una bola debajo de una caja',
                    [Language.French]: 'un ballon sous une boîte',
                    [Language.Italian]: 'una pallina sotto una scatola',
                    [Language.German]: 'ein Ball unter einer Kiste',
                    [Language.Russian]: 'мяч под коробкой',
                },
            },
        ],
    },
    [DeckName.Animals1]: {
        unlocked: true,
        completed: false,
        isSelected: false,
        deck: [
            {
                id: '1',
                image: assets.cards.animals1.cow,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a cow',
                    [Language.Spanish]: 'una vaca',
                    [Language.French]: 'une vache',
                    [Language.Italian]: 'un cappa',
                    [Language.German]: 'eine Kuh',
                    [Language.Russian]: 'корова',
                },
            },
            {
                id: '2',
                image: assets.cards.animals1.bird,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a bird',
                    [Language.Spanish]: 'un pájaro',
                    [Language.French]: 'un oiseau',
                    [Language.Italian]: 'un pinguino',
                    [Language.German]: 'ein Vogel',
                    [Language.Russian]: 'птица',
                },
            },
            {
                id: '3',
                image: assets.cards.animals1.bug,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a bug',
                    [Language.Spanish]: 'un insecto',
                    [Language.French]: 'un insecte',
                    [Language.Italian]: 'un grillo',
                    [Language.German]: 'ein Biest',
                    [Language.Russian]: 'грызун',
                },
            },
            {
                id: '4',
                image: assets.cards.animals1.cat,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a cat',
                    [Language.Spanish]: 'un gato',
                    [Language.French]: 'un chat',
                    [Language.Italian]: 'un gatto',
                    [Language.German]: 'ein Katze',
                    [Language.Russian]: 'кошка',
                },
            },
            {
                id: '5',
                image: assets.cards.animals1.chicken,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a chicken',
                    [Language.Spanish]: 'un pollito',
                    [Language.French]: 'un poulet',
                    [Language.Italian]: 'un pollo',
                    [Language.German]: 'ein Hähnchen',
                    [Language.Russian]: 'курица',
                },
            },
            {
                id: '6',
                image: assets.cards.animals1.dog,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a dog',
                    [Language.Spanish]: 'un perro',
                    [Language.French]: 'un chien',
                    [Language.Italian]: 'un cane',
                    [Language.German]: 'ein Hund',
                    [Language.Russian]: 'собака',
                },
            },
            {
                id: '7',
                image: assets.cards.animals1.fish,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a fish',
                    [Language.Spanish]: 'un pez',
                    [Language.French]: 'un poisson',
                    [Language.Italian]: 'un pesce',
                    [Language.German]: 'ein Fisch',
                    [Language.Russian]: 'рыба',
                },
            },
            {
                id: '8',
                image: assets.cards.animals1.horse,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a horse',
                    [Language.Spanish]: 'un caballo',
                    [Language.French]: 'un cheval',
                    [Language.Italian]: 'un cavallo',
                    [Language.German]: 'ein Pferd',
                    [Language.Russian]: 'лошадь',
                },
            },
            {
                id: '9',
                image: assets.cards.animals1.mouse,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a mouse',
                    [Language.Spanish]: 'un ratón',
                    [Language.French]: 'un souris',
                    [Language.Italian]: 'un gatto',
                    [Language.German]: 'ein Maus',
                    [Language.Russian]: 'мышь',
                },
            },
            {
                id: '10',
                image: assets.cards.animals1.pig,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a pig',
                    [Language.Spanish]: 'un cerdo',
                    [Language.French]: 'un cochon',
                    [Language.Italian]: 'un maiale',
                    [Language.German]: 'ein Schwein',
                    [Language.Russian]: 'свинья',
                },
            },
            {
                id: '11',
                image: assets.cards.animals1.rabbit,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a rabbit',
                    [Language.Spanish]: 'un conejo',
                    [Language.French]: 'un lapin',
                    [Language.Italian]: 'un riccio',
                    [Language.German]: 'ein Kaninchen',
                    [Language.Russian]: 'кролик',
                },
            },
            {
                id: '12',
                image: assets.cards.animals1.snake,
                isFlipped: false,
                languages: {
                    [Language.English]: 'a snake',
                    [Language.Spanish]: 'una serpiente',
                    [Language.French]: 'un serpent',
                    [Language.Italian]: 'un serpente',
                    [Language.German]: 'ein Schlangen',
                    [Language.Russian]: 'змея',
                },
            },
        ],
    },
    // [DeckName.Template]: {
    //     unlocked: true,
    //     completed: false,
    //     isSelected: false,
    //     deck: [
    //         {
    //             id: '1',
    //             image: card_0,
    //             isFlipped: false,
    //             languages: {
    //                 english: '',
    //             },
    //         },
    //         {
    //             id: '2',
    //             image: card_0,
    //             isFlipped: false,
    //             languages: {
    //                 english: '',
    //             },
    //         },
    //     ],
    // },
};

// TODO: move to outside database?
const languageLevels: GameLevels = {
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
                stars: 0,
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
                stars: 0,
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

export { characters, decks, languageLevels };
