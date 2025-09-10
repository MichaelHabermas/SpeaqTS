import { GenderedJokes, IJokeCidentals, Jokes, TimeOfDayJokes } from './IJokeCidentals';
import { GenderTarget, IncidentalCategory } from './types';
import { Gender } from '@/src/ts/enums/Gender';
import { Language } from '@/src/ts/enums/Language';
import { TimeOfDay } from '@/src/utils/getTimeOfDay';

// const a = [];
//  'Je vais en profiter pour faire une mise à jour si il est pas là.',

/**
 * "JOKES" are the messages that are sent when an individual player is thinking about their next move on their turn.
 * They are used to make the game more fun and engaging, used very sparingly during the NPC speaker's turn. They are done on the NPC speaker's turn, before the NPC player takes their turn.
 * these will only be used in the later levels, after the User has some comfort with the language.
 * The expectation is that the "setup" will be spoken first, have about a 2 second delay, and then deliver the "punchline". The speaker will then continue their turn.
 * [{ setup: '', punchline: '' }, { setup: '', punchline: '' }, ...]
 * Prefer classic jokes that are native to the language and culture, ones that are common among children ages 5-10.
 */
const GENERAL_CONSIDERING_JOKES: Jokes = {
  [Language.English]: [
    { setup: 'What did one banana say to the other banana?', punchline: "Nothing. It's a banana." },
    { setup: "What's Beethoven's favorite fruit?", punchline: 'BA - Na - Na - NAAAAAA!' },
    { setup: 'Why did the scarecrow win an award?', punchline: 'Because he was outstanding in his field.' },
    { setup: 'What do you call a fake noodle?', punchline: 'An impasta.' },
    { setup: "Why don't scientists trust atoms?", punchline: 'Because they make up everything.' },
    { setup: 'What do you get when you cross a snowman and a vampire?', punchline: 'Frostbite.' },
    { setup: 'Why did the bicycle fall over?', punchline: 'Because it was two tired.' },
    { setup: "What do you call cheese that isn't yours?", punchline: 'Nacho cheese.' },
    { setup: 'How does a penguin build its house?', punchline: 'Igloos it together.' },
    { setup: "I'm reading a book on anti-gravity.", punchline: "It's impossible to put down." },
    { setup: 'What do you call a lazy kangaroo?', punchline: 'Pouch potato.' },
    { setup: 'Why was the math book sad?', punchline: 'Because it had too many problems.' },
    { setup: 'Why did the coffee file a police report?', punchline: 'It got mugged.' },
  ],
  [Language.Spanish]: [
    { setup: '¿Qué le dijo un pez a otro?', punchline: '¡Nada!' },
    { setup: '¿Cuál es el último animal que subió al arca de Noé?', punchline: 'El del-fín.' },
    { setup: '¿Cómo estornuda un tomate?', punchline: '¡Keeeétchup!' },
    { setup: '¿Qué hace una abeja en el gimnasio?', punchline: '¡Zumba!' },
    { setup: '¿Qué le dice un jaguar a otro jaguar?', punchline: '¿Jaguar you?' },
    { setup: '¿Cómo se dice espejo en chino?', punchline: 'Ahí-toy.' },
  ],
  [Language.French]: [
    { setup: "Qu'est-ce qui est jaune et qui attend?", punchline: 'Jonathan.' },
    { setup: 'Que dit un citron à un autre?', punchline: "'Arrête de me presser!'" },
    {
      setup: 'Pourquoi les plongeurs plongent-ils toujours en arrière et jamais en avant?',
      punchline: 'Parce que sinon ils tombent toujours dans le bateau.',
    },
    { setup: "Qu'est-ce qu'une chauve-souris avec une perruque?", punchline: 'Une souris.' },
    { setup: "Qu'est-ce qu'un canif?", punchline: 'Un petit fien.' },
    { setup: 'Que fait une vache avec une radio?', punchline: 'De la musique Meuh-sique.' },
  ],
  [Language.Italian]: [
    { setup: 'Cosa fa un gallo in chiesa?', punchline: 'Chirichì-ede.' },
    { setup: 'Qual è il colmo per un elettricista?', punchline: 'Avere le idee poco chiare.' },
    {
      setup: "Un carabiniere ferma una macchina e dice: 'Signora, lei è in arresto'.",
      punchline: "'Perché?', chiede lei. 'Perché ha passato il rosso!'. 'Ma no, è che mi dona!'",
    },
    { setup: 'Cosa fa un chicco di caffè sotto la doccia?', punchline: 'Si lavazza.' },
    { setup: 'Tra fantasmi: "Tu ci credi agli umani?"', punchline: '' },
  ],
  [Language.German]: [
    { setup: 'Was sagt ein großer Stift zu einem kleinen Stift?', punchline: "'Wachs-mal-Stift!'" },
    { setup: 'Was ist das Lieblingsessen von Piraten?', punchline: 'Kap-pern!' },
    {
      setup: "Treffen sich zwei Ziegen. Sagt die eine: 'Kommst du mit zum Tanzen?'",
      punchline: "Sagt die andere: 'Nee, ich hab keinen Bock.'",
    },
    { setup: 'Was ist weiß und stört beim Essen?', punchline: 'Eine Lawine.' },
    { setup: 'Was sitzt auf einem Baum und schreit "Aha"?', punchline: 'Ein Uhu mit einem Sprachfehler.' },
    { setup: 'Was essen Autos am liebsten?', punchline: 'Park-Plätzchen.' },
  ],
  [Language.Russian]: [
    { setup: 'Что сказал один глаз другому?', punchline: 'Между нами что-то есть.' },
    { setup: 'Висит груша, нельзя скушать. Что это?', punchline: 'Боксёрская груша.' },
    { setup: 'Почему кошки не любят компьютеры?', punchline: 'Боятся мышек.' },
    { setup: 'Что можно приготовить, но нельзя съесть?', punchline: 'Уроки.' },
    { setup: 'Сколько горошин может войти в один стакан?', punchline: 'Нисколько, они ходить не умеют.' },
  ],
} as const;

const GENDERED_CONSIDERING_JOKES: GenderedJokes = {
  [GenderTarget.Other]: {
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

const TIME_OF_DAY_CONSIDERING_JOKES: TimeOfDayJokes = {
  [TimeOfDay.Morning]: {
    [Language.English]: [],
    [Language.Spanish]: [],
    [Language.French]: [],
    [Language.Italian]: [],
    [Language.German]: [],
    [Language.Russian]: [],
  },
  [TimeOfDay.Day]: {
    [Language.English]: [],
    [Language.Spanish]: [],
    [Language.French]: [],
    [Language.Italian]: [],
    [Language.German]: [],
    [Language.Russian]: [],
  },
  [TimeOfDay.Evening]: {
    [Language.English]: [],
    [Language.Spanish]: [],
    [Language.French]: [],
    [Language.Italian]: [],
    [Language.German]: [],
    [Language.Russian]: [],
  },
} as const;

export const jokes: IJokeCidentals = {
  [IncidentalCategory.General]: GENERAL_CONSIDERING_JOKES,
  [IncidentalCategory.TimeOfDay]: TIME_OF_DAY_CONSIDERING_JOKES,
  [IncidentalCategory.Gender]: GENDERED_CONSIDERING_JOKES,
} as const;
