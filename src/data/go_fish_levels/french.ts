import { GFLevels, GFReqResMap, IResponses, Requests } from '@/src/ts/types/GoFish';
import { frQPost, frSPost, frQPPost, sPost, frSPPost, frAllQPost, frExPost } from '../sentenceEnders';

/**
 * French Go Fish Requests - Progressive complexity from basic to advanced
 * Follows French grammar rules: cases, formality levels, modal verbs, conditional statements, hypothetical questions, direct appeals, hedging, indirect expressions of need, suggestions, pseudo-questions, assertions, declarations of intent, very polite and formal requests, strategic and game-oriented requests, expressions of urgency, complex conditional statements, hypothetical questions, direct appeals, speculative requests, exchange proposals
 */
export const frenchReq: Requests = {
  '1': { pre: { N: '' }, post: frQPost },
  '2': { pre: { N: 'Je veux' }, post: frSPost },
  '3': { pre: { N: 'Je voudrais' }, post: frSPPost },
  '4': { pre: { N: 'Est-ce que tu as' }, post: frAllQPost },
  '5': { pre: { N: 'Par hasard, est-ce que tu as' }, post: frQPost },
  '6': { pre: { N: "Est-ce que t'as" }, post: frAllQPost },
  '7': { pre: { N: "Par hasard, est-ce que t'as" }, post: frQPost },
  '8': { pre: { N: "T'as" }, post: frAllQPost },
  '9': { pre: { N: "Par hasard, t'as" }, post: frQPost },
  '10': { pre: { N: 'Est-ce que tu aurais' }, post: frAllQPost },
  '11': { pre: { N: 'Par hasard, est-ce que tu aurais' }, post: frQPost },
  '12': { pre: { N: "Est-ce que t'aurais" }, post: frAllQPost },
  '13': { pre: { N: "Par hasard, est-ce que t'aurais" }, post: frQPost },
  '14': { pre: { N: "T'aurais" }, post: frAllQPost },
  '15': { pre: { N: "Par hasard, t'aurais" }, post: frQPost },
  '16': { pre: { N: "J'aimerais bien avoir" }, post: frSPPost },
  '17': { pre: { N: "J'aimerais avoir" }, post: frSPost },
  // TODO: special case for these during request construction (d')
  '18': { pre: { N: "J'ai besoin d'" }, post: frSPost },
  '19': { pre: { N: "J'aurais besoin d'" }, post: frSPost },
  '20': { pre: { N: 'Est-ce que je peux avoir' }, post: frQPPost },
  '21': { pre: { N: 'Est-ce que je pourrais avoir' }, post: frQPPost },
  '22': { pre: { N: "J'aimerais que tu me donnes" }, post: frSPPost },
  '23': { pre: { N: 'Est-ce que tu peux me donner' }, post: frQPPost },
  '24': { pre: { N: 'Par hasard, est-ce que tu peux me donner' }, post: frQPost },
  '25': { pre: { N: 'Est-ce que tu pourrais me donner' }, post: frQPPost },
  '26': { pre: { N: 'Par hasard, est-ce que tu pourrais me donner' }, post: frQPost },
  '27': { pre: { N: 'Est-ce que tu peux me passer' }, post: frQPPost },
  '28': { pre: { N: 'Par hasard, est-ce que tu peux me passer' }, post: frQPost },
  '29': { pre: { N: 'Est-ce que tu pourrais me passer' }, post: frQPPost },
  '30': { pre: { N: 'Par hasard, est-ce que tu pourrais me passer' }, post: frQPost },
  '31': { pre: { N: "J'ai besoin d'" }, post: { M: [], N: [' pour faire une paire.'], F: [] } },
  '32': { pre: { N: "J'aurais besoin d'" }, post: { M: [], N: [' pour faire une paire.'], F: [] } },
  '33': { pre: { N: "Pour faire une paire, j'ai besoin d'" }, post: sPost },
  '34': { pre: { N: "Pour faire une paire, j'aurais besoin d'" }, post: sPost },
  '35': { pre: { N: "Si t'as" }, post: { M: [], N: [", je veux bien l'avoir."], F: [] } },
  '36': { pre: { N: "Si t'as" }, post: { M: [], N: [", je voudrais bien l'avoir."], F: [] } },
  '37': { pre: { N: "Si t'as" }, post: { M: [', je le veux bien.'], N: [', je le veux bien.'], F: [', je la veux bien.'] } },
  '38': { pre: { N: "Si t'as" }, post: { M: [', je le voudrais bien.'], N: [', je le voudrais bien.'], F: [', je la voudrais bien.'] } },
  '39': { pre: { N: "T'as" }, post: { M: [], N: [' oui ?'], F: [] } },
  '40': { pre: { N: "T'as" }, post: { M: [], N: [' ouais ?'], F: [] } },
  '41': { pre: { N: "T'as" }, post: { M: [], N: [' toi, non ?'], F: [] } },
  '42': { pre: { N: "Si t'as" }, post: { M: [", j'en veux bien un."], N: [", j'en veux bien un."], F: [", j'en veux bien une."] } },
  '43': {
    pre: { N: "Si t'as" },
    post: {
      M: [', est-ce que tu peux me le donner ?'],
      N: [', est-ce que tu peux me le donner ?'],
      F: [', est-ce que tu peux me la donner ?'],
    },
  },
  '44': {
    pre: { N: "Si t'as" },
    post: {
      M: [', est-ce que tu pourrais me le donner ?'],
      N: [', est-ce que tu pourrais me le donner ?'],
      F: [', est-ce que tu pourrais me la donner ?'],
    },
  },
  '45': { pre: { N: "Je pense que t'as" }, post: sPost },
  '46': { pre: { N: "Je crois que t'as" }, post: sPost },
  '47': { pre: { N: "T'as pas" }, post: frQPost },
  '48': { pre: { N: "T'aurais pas" }, post: frQPost },
  '49': { pre: { N: "T'as pas" }, post: { M: [], N: [' si ?'], F: [] } },
  '50': { pre: { N: "T'as pas" }, post: { M: [], N: [' non ?'], F: [] } },
  '51': { pre: { N: "T'aurais" }, post: { M: [], N: [' si ?'], F: [] } },
  '52': { pre: { N: "T'aurais" }, post: { M: [], N: [' non ?'], F: [] } },
  '53': { pre: { N: "T'as pas" }, post: { M: [], N: [' toi, non ?'], F: [] } },
  '54': { pre: { N: "T'aurais pas" }, post: { M: [], N: [' toi, non ?'], F: [] } },
  '55': {
    pre: { N: "Si t'as" },
    post: {
      M: [', est-ce que tu peux me le donner ?'],
      N: [', est-ce que tu peux me le donner ?'],
      F: [', est-ce que tu peux me la donner ?'],
    },
  },
  '56': {
    pre: { N: "Si t'as" },
    post: {
      M: [", est-ce que tu peux m'en donner un ?"],
      N: [", est-ce que tu peux m'en donner un ?"],
      F: [", est-ce que tu peux m'en donner une ?"],
    },
  },
  '57': {
    pre: { N: "Si par hasard t'as" },
    post: {
      M: [', je le veux bien.'],
      N: [', je le veux bien.'],
      F: [', je la veux bien.'],
    },
  },
  '58': { pre: { N: "Si t'as" }, post: { M: [], N: [", est-ce que je peux l'avoir ?"], F: [] } },
  '59': { pre: { N: 'Il me faut' }, post: sPost },
  '60': { pre: { N: 'Il me faudrait' }, post: sPost },
  '61': { pre: { N: 'Je vais te demander' }, post: sPost },
  '62': { pre: { N: 'Auriez-vous' }, post: frQPost },
  '63': { pre: { N: 'Est-ce que vous avez' }, post: frQPost },
  '64': { pre: { N: 'Est-ce que vous auriez' }, post: frQPost },
  '65': { pre: { N: "J'aimerais" }, post: sPost },
  '66': { pre: { N: 'Est-ce que vous pouvez me donner' }, post: frQPost },
  '67': { pre: { N: 'Est-ce que vous pourriez me donner' }, post: frQPost },
  '68': {
    pre: { N: "Si t'as" },
    post: {
      M: [', je veux bien te le prendre.'],
      N: [', je veux bien te le prendre.'],
      F: [', je veux bien te la prendre.'],
    },
  },
  '69': { pre: { N: 'Si vous avez' }, post: { M: [], N: [", je veux bien l'avoir."], F: [] } },
  '70': {
    pre: { N: 'Si vous avez' },
    post: {
      M: [', je le veux bien.'],
      N: [', je le veux bien.'],
      F: [', je la veux bien.'],
    },
  },
  '71': {
    pre: { N: 'Si vous avez' },
    post: {
      M: [", j'en veux bien un."],
      N: [", j'en veux bien un."],
      F: [", j'en veux bien une."],
    },
  },
  '72': {
    pre: { N: 'Si vous avez' },
    post: {
      M: [', je veux bien vous le prendre.'],
      N: [', je veux bien vous le prendre.'],
      F: [', je veux bien vous la} prendre.'],
    },
  },
  '73': { pre: { N: 'Vous avez' }, post: { M: [], N: [' oui ?'], F: [] } },
  '74': { pre: { N: 'Vous avez' }, post: { M: [], N: [' vous, non ?'], F: [] } },
  '75': { pre: { N: "Vous n'avez pas" }, post: frQPost },
  '76': { pre: { N: "Vous n'avez pas" }, post: { M: [], N: [' si ?'], F: [] } },
  '77': { pre: { N: "Vous n'auriez pas" }, post: { M: [], N: [' si ?'], F: [] } },
};

const unePost = { M: [' un.'], F: [' une.'], N: [' un.'] } as const;
const tiens = { N: [', tiens.'] } as const;

export const frenchRes: IResponses = {
  y: {
    '1': { addItem: false, pre: { N: 'Oui' }, post: sPost },
    '2': { addItem: false, pre: { N: 'Ouais' }, post: sPost },
    '3': { addItem: false, pre: { N: "C'est vrai" }, post: sPost },
    '4': { addItem: false, pre: { N: 'En effet' }, post: sPost },
    '5': { addItem: false, pre: { N: "T'as raison" }, post: sPost },
    '6': { addItem: false, pre: { N: 'Bien sûr' }, post: sPost },
    '7': { addItem: false, pre: { N: 'Pas de problème' }, post: frExPost },
    '8': { addItem: false, pre: { N: 'Si' }, post: sPost },
    '9': { addItem: false, pre: { N: "T'as de la chance" }, post: sPost },
    '10': { addItem: false, pre: { N: "Oui, t'as de la chance" }, post: sPost },
    '11': { addItem: false, pre: { N: "Ouais, t'as de la chance" }, post: sPost },
    '12': { addItem: false, pre: { N: "En effet, t'as de la chance" }, post: sPost },
    '13': { addItem: false, pre: { N: 'Tiens' }, post: frExPost },
    '14': { addItem: false, pre: { N: 'Oui' }, post: tiens },
    '15': { addItem: false, pre: { N: 'Ouais' }, post: tiens },
    '16': { addItem: false, pre: { N: "T'as de la chance" }, post: tiens },
    '17': { addItem: false, pre: { N: "C'est vrai" }, post: tiens },
    '18': { addItem: false, pre: { N: 'En effet' }, post: tiens },
    '19': { addItem: false, pre: { N: "T'as raison" }, post: tiens },
    '20': { addItem: false, pre: { N: 'Bien sûr' }, post: tiens },
    '21': { addItem: false, pre: { N: 'Pas de problème' }, post: tiens },
    '22': { addItem: false, pre: { N: 'Voilà' }, post: sPost },
    '23': { addItem: false, pre: { N: 'Oui, voilà' }, post: sPost },
    '24': { addItem: false, pre: { N: 'Ouais, voilà' }, post: sPost },
    '25': { addItem: false, pre: { N: 'Tiens, voilà' }, post: sPost },
    '26': { addItem: false, pre: { N: "T'as de la chance, voilà" }, post: sPost },
    '27': { addItem: false, pre: { N: "C'est vrai, voilà" }, post: sPost },
    '28': { addItem: false, pre: { N: 'En effet, voilà' }, post: sPost },
    '29': { addItem: false, pre: { N: "T'as raison, voilà" }, post: sPost },
    '30': { addItem: false, pre: { N: 'Bien sûr, voilà' }, post: sPost },
    '31': { addItem: false, pre: { N: 'Pas de problème, voilà' }, post: sPost },
    '32': { addItem: false, pre: { N: 'En voilà' }, post: unePost },
    '33': { addItem: false, pre: { N: 'Oui, en voilà' }, post: unePost },
    '34': { addItem: false, pre: { N: 'Ouais, en voilà un', M: 'Ouais, en voilà un', F: 'Ouais, en voilà une' }, post: unePost },
    '35': { addItem: false, pre: { N: 'Tiens, en voilà' }, post: unePost },
    '36': { addItem: false, pre: { N: "T'as de la chance, en voilà" }, post: unePost },
    '37': { addItem: false, pre: { N: "C'est vrai, en voilà" }, post: unePost },
    '38': { addItem: false, pre: { N: 'En effet, en voilà' }, post: unePost },
    '39': { addItem: false, pre: { N: "T'as raison, en voilà" }, post: unePost },
    '40': { addItem: false, pre: { N: 'Bien sûr, en voilà' }, post: unePost },
    '41': { addItem: false, pre: { N: 'Pas de problème, en voilà' }, post: unePost },
    '42': { addItem: false, pre: { N: 'Le voilà', M: 'Le voilà', F: 'La voilà' }, post: sPost },
    '43': { addItem: false, pre: { N: 'Oui, le voilà', M: 'Oui, le voilà', F: 'Oui, la voilà' }, post: frExPost },
    '44': { addItem: false, pre: { N: 'Ouais, le voilà', M: 'Ouais, le voilà', F: 'Ouais, la voilà' }, post: frExPost },
    '45': { addItem: false, pre: { N: 'Tiens, le voilà', M: 'Tiens, le voilà', F: 'Tiens, la voilà' }, post: frExPost },
    '46': { addItem: false, pre: { N: "T'as de la chance, le voilà", M: "T'as de la chance, le voilà", F: "T'as de la chance, la voilà" }, post: frExPost },
    '47': { addItem: false, pre: { N: "C'est vrai, le voilà", M: "C'est vrai, le voilà", F: "C'est vrai, la voilà" }, post: frExPost },
    '48': { addItem: false, pre: { N: 'En effet, le voilà', M: 'En effet, le voilà', F: 'En effet, la voilà' }, post: frExPost },
    '49': { addItem: false, pre: { N: "T'as raison, le voilà", M: "T'as raison, le voilà", F: "T'as raison, la voilà" }, post: frExPost },
    '50': { addItem: false, pre: { N: 'Bien sûr, le voilà', M: 'Bien sûr, le voilà', F: 'Bien sûr, la voilà' }, post: frExPost },
    '51': { addItem: false, pre: { N: 'Pas de problème, le voilà', M: 'Pas de problème, le voilà', F: 'Pas de problème, la voilà' }, post: frExPost },
    '52': { addItem: false, pre: { N: 'Prends' }, post: sPost },
    '53': { addItem: false, pre: { N: 'Oui, prends' }, post: sPost },
    '54': { addItem: false, pre: { N: 'Ouais, prends' }, post: sPost },
    '55': { addItem: false, pre: { N: 'Tiens, prends' }, post: sPost },
    '56': { addItem: false, pre: { N: "T'as de la chance, prends" }, post: sPost },
    '57': { addItem: false, pre: { N: "C'est vrai, prends" }, post: sPost },
    '58': { addItem: false, pre: { N: 'En effet, prends' }, post: sPost },
    '59': { addItem: false, pre: { N: "T'as raison, prends" }, post: sPost },
    '60': { addItem: false, pre: { N: 'Bien sûr, prends' }, post: sPost },
    '61': { addItem: false, pre: { N: 'Pas de problème, prends' }, post: sPost },
    '62': { addItem: false, pre: { N: 'Prends-en' }, post: unePost },
    '63': { addItem: false, pre: { N: 'Oui, prends-en' }, post: unePost },
    '64': { addItem: false, pre: { N: 'Ouais, prends-en' }, post: unePost },
    '65': { addItem: false, pre: { N: 'Tiens, prends-en' }, post: unePost },
    '66': { addItem: false, pre: { N: "T'as de la chance, prends-en" }, post: unePost },
    '67': { addItem: false, pre: { N: "C'est vrai, prends-en" }, post: unePost },
    '68': { addItem: false, pre: { N: 'En effet, prends-en' }, post: unePost },
    '69': { addItem: false, pre: { N: "T'as raison, prends-en" }, post: unePost },
    '70': { addItem: false, pre: { N: 'Bien sûr, prends-en' }, post: unePost },
    '71': { addItem: false, pre: { N: 'Pas de problème, prends-en' }, post: unePost },

    '72': { addItem: false, pre: { N: 'Prends-le', M: 'Prends-le', F: 'Prends-la' }, post: sPost },
    '73': { addItem: false, pre: { N: 'Oui, prends-le', M: 'Oui, prends-le', F: 'Oui, prends-la' }, post: sPost },
    '74': { addItem: false, pre: { N: 'Ouais, prends-le', M: 'Ouais, prends-le', F: 'Ouais, prends-la' }, post: sPost },
    '75': { addItem: false, pre: { N: 'Tiens, prends-le', M: 'Tiens, prends-le', F: 'Tiens, prends-la' }, post: sPost },
    '76': {
      addItem: false,
      pre: { N: "T'as de la chance, prends-le", M: "T'as de la chance, prends-le", F: "T'as de la chance, prends-la" },
      post: sPost,
    },
    '77': { addItem: false, pre: { N: "C'est vrai, prends-le", M: "C'est vrai, prends-le", F: "C'est vrai, prends-la" }, post: sPost },
    '78': { addItem: false, pre: { N: 'En effet, prends-le', M: 'En effet, prends-le', F: 'En effet, prends-la' }, post: sPost },
    '79': { addItem: false, pre: { N: "T'as raison, prends-le", M: "T'as raison, prends-le", F: "T'as raison, prends-la" }, post: sPost },
    '80': { addItem: false, pre: { N: 'Bien sûr, prends-le', M: 'Bien sûr, prends-le', F: 'Bien sûr, prends-la' }, post: sPost },
    '81': { addItem: false, pre: { N: 'Pas de problème, prends-le', M: 'Pas de problème, prends-le', F: 'Pas de problème, prends-la' }, post: sPost },
    '82': { addItem: true, pre: { N: "J'ai" }, post: sPost },
    '83': { addItem: true, pre: { N: "Oui, j'ai" }, post: sPost },
    '84': { addItem: true, pre: { N: "Ouais, j'ai" }, post: sPost },
    '85': { addItem: true, pre: { N: "J'ai" }, post: tiens },
    '86': { addItem: true, pre: { N: "T'as de la chance, j'ai" }, post: sPost },
    '87': { addItem: true, pre: { N: "C'est vrai, j'ai" }, post: sPost },
    '88': { addItem: true, pre: { N: "En effet, j'ai" }, post: sPost },
    '89': { addItem: true, pre: { N: "T'as raison, j'ai" }, post: sPost },
    '90': { addItem: true, pre: { N: "Bien sûr, j'ai" }, post: sPost },
    '91': { addItem: true, pre: { N: "Pas de problème, j'ai" }, post: sPost },
    '92': { addItem: false, pre: { N: "J'en ai" }, post: unePost },
    '93': { addItem: false, pre: { N: "Oui, j'en ai" }, post: unePost },
    '94': { addItem: false, pre: { N: "Ouais, j'en ai" }, post: unePost },
    '95': { addItem: false, pre: { N: "J'en ai un", M: "J'en ai un", F: "J'en ai une" }, post: tiens },
    '96': { addItem: false, pre: { N: "T'as de la chance, j'en ai" }, post: unePost },
    '97': { addItem: false, pre: { N: "C'est vrai, j'en ai" }, post: unePost },
    '98': { addItem: false, pre: { N: "En effet, j'en ai" }, post: unePost },
    '99': { addItem: false, pre: { N: "T'as raison, j'en ai" }, post: unePost },
    '100': { addItem: false, pre: { N: "Bien sûr, j'en ai" }, post: unePost },
    '101': { addItem: false, pre: { N: "Pas de problème, j'en ai" }, post: unePost },
    '102': { addItem: true, pre: { N: 'Je pense avoir' }, post: sPost },
    '103': { addItem: true, pre: { N: 'Oui, je pense avoir' }, post: sPost },
    '104': { addItem: true, pre: { N: 'Ouais, je pense avoir' }, post: sPost },
    '105': { addItem: true, pre: { N: "T'as de la chance, je pense avoir" }, post: sPost },
    '106': { addItem: true, pre: { N: "C'est vrai, je pense avoir" }, post: sPost },
    '107': { addItem: true, pre: { N: 'En effet, je pense avoir' }, post: sPost },
    '108': { addItem: true, pre: { N: 'Bien sûr, je pense avoir' }, post: sPost },
    '109': { addItem: true, pre: { N: 'Pas de problème, je pense avoir' }, post: sPost },
    '110': { addItem: false, pre: { N: 'Je pense en avoir' }, post: unePost },
    '111': { addItem: false, pre: { N: 'Oui, je pense en avoir' }, post: unePost },
    '112': { addItem: false, pre: { N: 'Ouais, je pense en avoir' }, post: unePost },
    '113': { addItem: false, pre: { N: "T'as de la chance, je pense en avoir" }, post: unePost },
    '114': { addItem: false, pre: { N: "C'est vrai, je pense en avoir" }, post: unePost },
    '115': { addItem: false, pre: { N: 'En effet, je pense en avoir' }, post: unePost },
    '116': { addItem: false, pre: { N: 'Bien sûr, je pense en avoir' }, post: unePost },
    '117': { addItem: false, pre: { N: 'Pas de problème, je pense en avoir' }, post: unePost },
    '118': { addItem: false, pre: { N: 'Je pense avoir ça' }, post: sPost },
    '119': { addItem: false, pre: { N: 'Oui, je pense avoir ça' }, post: sPost },
    '120': { addItem: false, pre: { N: 'Ouais, je pense avoir ça' }, post: sPost },
    '121': { addItem: false, pre: { N: "T'as de la chance, je pense avoir ça" }, post: sPost },
    '122': { addItem: false, pre: { N: "C'est vrai, je pense avoir ça" }, post: sPost },
    '123': { addItem: false, pre: { N: 'En effet, je pense avoir ça' }, post: sPost },
    '124': { addItem: false, pre: { N: 'Bien sûr, je pense avoir ça' }, post: sPost },
    '125': { addItem: false, pre: { N: 'Pas de problème, je pense avoir ça' }, post: sPost },
    '126': { addItem: true, pre: { N: "Je pense que j'ai" }, post: sPost },
    '127': { addItem: true, pre: { N: "Oui, je pense que j'ai" }, post: sPost },
    '128': { addItem: true, pre: { N: "Ouais, je pense que j'ai" }, post: sPost },
    '129': { addItem: true, pre: { N: "T'as de la chance, je pense que j'ai" }, post: sPost },
    '130': { addItem: true, pre: { N: "C'est vrai, je pense que j'ai" }, post: sPost },
    '131': { addItem: true, pre: { N: "En effet, je pense que j'ai" }, post: sPost },
    '132': { addItem: true, pre: { N: "Bien sûr, je pense que j'ai" }, post: sPost },
    '133': { addItem: true, pre: { N: "Pas de problème, je pense que j'ai" }, post: sPost },
    '134': { addItem: false, pre: { N: "Je pense que j'en ai" }, post: unePost },
    '135': { addItem: false, pre: { N: "Oui, je pense que j'en ai" }, post: unePost },
    '136': { addItem: false, pre: { N: "Ouais, je pense que j'en ai" }, post: unePost },
    '137': { addItem: false, pre: { N: "T'as de la chance, je pense que j'en ai" }, post: unePost },
    '138': { addItem: false, pre: { N: "C'est vrai, je pense que j'en ai" }, post: unePost },
    '139': { addItem: false, pre: { N: "En effet, je pense que j'en ai" }, post: unePost },
    '140': { addItem: false, pre: { N: "Bien sûr, je pense que j'en ai" }, post: unePost },
    '141': { addItem: false, pre: { N: "Pas de problème, je pense que j'en ai" }, post: unePost },
    '142': { addItem: true, pre: { N: "Je crois que j'ai" }, post: sPost },
    '143': { addItem: true, pre: { N: "Oui, je crois que j'ai" }, post: sPost },
    '144': { addItem: true, pre: { N: "Ouais, je crois que j'ai" }, post: sPost },
    '145': { addItem: true, pre: { N: "T'as de la chance, je crois que j'ai" }, post: sPost },
    '146': { addItem: true, pre: { N: "C'est vrai, je crois que j'ai" }, post: sPost },
    '147': { addItem: true, pre: { N: "En effet, je crois que j'ai" }, post: sPost },
    '148': { addItem: true, pre: { N: "Bien sûr, je crois que j'ai" }, post: sPost },
    '149': { addItem: true, pre: { N: "Pas de problème, je crois que j'ai" }, post: sPost },
    '150': { addItem: false, pre: { N: "Je crois que j'en ai" }, post: unePost },
    '151': { addItem: false, pre: { N: "Oui, je crois que j'en ai" }, post: unePost },
    '152': { addItem: false, pre: { N: "Ouais, je crois que j'en ai" }, post: unePost },
    '153': { addItem: false, pre: { N: "T'as de la chance, je crois que j'en ai" }, post: unePost },
    '154': { addItem: false, pre: { N: "C'est vrai, je crois que j'en ai" }, post: unePost },
    '155': { addItem: false, pre: { N: "En effet, je crois que j'en ai" }, post: unePost },
    '156': { addItem: false, pre: { N: "Bien sûr, je crois que j'en ai" }, post: unePost },
    '157': { addItem: false, pre: { N: "Pas de problème, je crois que j'en ai" }, post: unePost },
    '158': { addItem: true, pre: { N: 'Je crois avoir' }, post: sPost },
    '159': { addItem: true, pre: { N: 'Oui, je crois avoir' }, post: sPost },
    '160': { addItem: true, pre: { N: 'Ouais, je crois avoir' }, post: sPost },
    '161': { addItem: true, pre: { N: "T'as de la chance, je crois avoir" }, post: sPost },
    '162': { addItem: true, pre: { N: "C'est vrai, je crois avoir" }, post: sPost },
    '163': { addItem: true, pre: { N: 'En effet, je crois avoir' }, post: sPost },
    '164': { addItem: true, pre: { N: 'Bien sûr, je crois avoir' }, post: sPost },
    '165': { addItem: true, pre: { N: 'Pas de problème, je crois avoir' }, post: sPost },
    '166': { addItem: false, pre: { N: 'Je crois en avoir' }, post: unePost },
    '167': { addItem: false, pre: { N: 'Oui, je crois en avoir' }, post: unePost },
    '168': { addItem: false, pre: { N: 'Ouais, je crois en avoir' }, post: unePost },
    '169': { addItem: false, pre: { N: "T'as de la chance, je crois en avoir" }, post: unePost },
    '170': { addItem: false, pre: { N: "C'est vrai, je crois en avoir" }, post: unePost },
    '171': { addItem: false, pre: { N: 'En effet, je crois en avoir' }, post: unePost },
    '172': { addItem: false, pre: { N: 'Bien sûr, je crois en avoir' }, post: unePost },
    '173': { addItem: false, pre: { N: 'Pas de problème, je crois en avoir' }, post: unePost },
    '174': { addItem: false, pre: { N: 'Je peux' }, post: sPost },
    '175': { addItem: false, pre: { N: 'Oui, je peux' }, post: sPost },
    '176': { addItem: false, pre: { N: 'Ouais, je peux' }, post: sPost },
    '177': { addItem: false, pre: { N: 'Je peux' }, post: tiens },
    '178': { addItem: false, pre: { N: "T'as de la chance, je peux" }, post: sPost },
    '179': { addItem: false, pre: { N: 'En effet, je peux' }, post: sPost },
    '180': { addItem: false, pre: { N: 'Bien sûr, je peux' }, post: sPost },
    '181': { addItem: false, pre: { N: 'Pas de problème, je peux' }, post: sPost },
    '182': { addItem: true, pre: { N: 'Tu peux avoir' }, post: sPost },
    '183': { addItem: true, pre: { N: 'Oui, tu peux avoir' }, post: sPost },
    '184': { addItem: true, pre: { N: 'Ouais, tu peux avoir' }, post: sPost },
    '185': { addItem: true, pre: { N: 'Tu peux avoir' }, post: tiens },
    '186': { addItem: true, pre: { N: "T'as de la chance, tu peux avoir" }, post: sPost },
    '187': { addItem: true, pre: { N: 'En effet, tu peux avoir' }, post: sPost },
    '188': { addItem: true, pre: { N: 'Bien sûr, tu peux avoir' }, post: sPost },
    '189': { addItem: true, pre: { N: 'Pas de problème, tu peux avoir' }, post: sPost },
    '190': { addItem: false, pre: { N: 'Tu peux en avoir' }, post: unePost },
    '191': { addItem: false, pre: { N: 'Oui, tu peux en avoir' }, post: unePost },
    '192': { addItem: false, pre: { N: 'Ouais, tu peux en avoir' }, post: unePost },
    '193': { addItem: false, pre: { N: 'Tu peux en avoir un', M: 'Tu peux en avoir un', F: 'Tu peux en avoir une' }, post: tiens },
    '194': { addItem: false, pre: { N: "T'as de la chance, tu peux en avoir" }, post: unePost },
    '195': { addItem: false, pre: { N: "C'est vrai, tu peux en avoir" }, post: unePost },
    '196': { addItem: false, pre: { N: 'En effet, tu peux en avoir' }, post: unePost },
    '197': { addItem: false, pre: { N: "T'as raison, tu peux en avoir" }, post: unePost },
    '198': { addItem: false, pre: { N: 'Bien sûr, tu peux en avoir' }, post: unePost },
    '199': { addItem: false, pre: { N: 'Pas de problème, tu peux en avoir' }, post: unePost },
    '200': { addItem: false, pre: { N: "Tu peux l'avoir" }, post: sPost },
    '201': { addItem: false, pre: { N: "Oui, tu peux l'avoir" }, post: sPost },
    '202': { addItem: false, pre: { N: "Ouais, tu peux l'avoir" }, post: sPost },
    '203': { addItem: false, pre: { N: "Tu peux l'avoir" }, post: tiens },
    '204': { addItem: false, pre: { N: "T'as de la chance, tu peux l'avoir" }, post: sPost },
    '205': { addItem: false, pre: { N: "C'est vrai, tu peux l'avoir" }, post: sPost },
    '206': { addItem: false, pre: { N: "En effet, tu peux l'avoir" }, post: sPost },
    '207': { addItem: false, pre: { N: "T'as raison, tu peux l'avoir" }, post: sPost },
    '208': { addItem: false, pre: { N: "Bien sûr, tu peux l'avoir" }, post: sPost },
    '209': { addItem: false, pre: { N: "Pas de problème, tu peux l'avoir" }, post: sPost },
    '210': { addItem: true, pre: { N: 'Je peux te donner' }, post: sPost },
    '211': { addItem: true, pre: { N: 'Oui, je peux te donner' }, post: sPost },
    '212': { addItem: true, pre: { N: 'Ouais, je peux te donner' }, post: sPost },
    '213': { addItem: true, pre: { N: 'Je peux te donner' }, post: tiens },
    '214': { addItem: true, pre: { N: "T'as de la chance, je peux te donner" }, post: sPost },
    '215': { addItem: true, pre: { N: "C'est vrai, je peux te donner" }, post: sPost },
    '216': { addItem: true, pre: { N: 'En effet, je peux te donner' }, post: sPost },
    '217': { addItem: true, pre: { N: "T'as raison, je peux te donner" }, post: sPost },
    '218': { addItem: true, pre: { N: 'Bien sûr, je peux te donner' }, post: sPost },
    '219': { addItem: true, pre: { N: 'Pas de problème, je peux te donner' }, post: sPost },
    '220': { addItem: false, pre: { N: "Je peux t'en donner" }, post: unePost },
    '221': { addItem: false, pre: { N: "Oui, je peux t'en donner" }, post: unePost },
    '222': { addItem: false, pre: { N: "Ouais, je peux t'en donner" }, post: unePost },
    '223': { addItem: false, pre: { N: "Je peux t'en donner un", M: "Je peux t'en donner un", F: "Je peux t'en donner une" }, post: tiens },
    '224': { addItem: false, pre: { N: "T'as de la chance, je peux t'en donner" }, post: unePost },
    '225': { addItem: false, pre: { N: "C'est vrai, je peux t'en donner" }, post: unePost },
    '226': { addItem: false, pre: { N: "En effet, je peux t'en donner" }, post: unePost },
    '227': { addItem: false, pre: { N: "T'as raison, je peux t'en donner" }, post: unePost },
    '228': { addItem: false, pre: { N: "Bien sûr, je peux t'en donner" }, post: unePost },
    '229': { addItem: false, pre: { N: "Pas de problème, je peux t'en donner" }, post: unePost },
    '230': { addItem: false, pre: { N: 'Je peux te le donner', M: 'Je peux te le donner', F: 'Je peux te la donner' }, post: sPost },
    '231': { addItem: false, pre: { N: 'Oui, je peux te le donner', M: 'Oui, je peux te le donner', F: 'Oui, je peux te la donner' }, post: sPost },
    '232': { addItem: false, pre: { N: 'Ouais, je peux te le donner', M: 'Ouais, je peux te le donner', F: 'Ouais, je peux te la donner' }, post: sPost },
    '233': { addItem: false, pre: { N: 'Je peux te le donner', M: 'Je peux te le donner', F: 'Je peux te le donner' }, post: tiens },
    '234': {
      addItem: false,
      pre: { N: "T'as de la chance, je peux te le donner", M: "T'as de la chance, je peux te le donner", F: "T'as de la chance, je peux te le donner" },
      post: sPost,
    },
    '235': {
      addItem: false,
      pre: { N: "C'est vrai, je peux te le donner", M: "C'est vrai, je peux te le donner", F: "C'est vrai, je peux te le donner" },
      post: sPost,
    },
    '236': {
      addItem: false,
      pre: { N: 'En effet, je peux te le donner', M: 'En effet, je peux te le donner', F: 'En effet, je peux te la donner' },
      post: sPost,
    },
    '237': {
      addItem: false,
      pre: { N: "T'as raison, je peux te le donner", M: "T'as raison, je peux te le donner", F: "T'as raison, je peux te le donner" },
      post: sPost,
    },
    '238': {
      addItem: false,
      pre: { N: 'Bien sûr, je peux te le donner', M: 'Bien sûr, je peux te le donner', F: 'Bien sûr, je peux te la donner' },
      post: sPost,
    },
    '239': {
      addItem: false,
      pre: { N: 'Pas de problème, je peux te le donner', M: 'Pas de problème, je peux te le donner', F: 'Pas de problème, je peux te la donner' },
      post: sPost,
    },
    '240': { addItem: false, pre: { N: 'Tu peux en prendre' }, post: unePost },
    '241': { addItem: false, pre: { N: 'Oui, tu peux en prendre' }, post: unePost },
    '242': { addItem: false, pre: { N: 'Ouais, tu peux en prendre' }, post: unePost },
    '243': { addItem: false, pre: { N: 'Tiens, tu peux en prendre' }, post: unePost },
    '244': { addItem: false, pre: { N: "T'as de la chance, tu peux en prendre" }, post: unePost },
    '245': { addItem: false, pre: { N: "C'est vrai, tu peux en prendre" }, post: unePost },
    '246': { addItem: false, pre: { N: 'En effet, tu peux en prendre' }, post: unePost },
    '247': { addItem: false, pre: { N: "T'as raison, tu peux en prendre" }, post: unePost },
    '248': { addItem: false, pre: { N: 'Bien sûr, tu peux en prendre' }, post: unePost },
    '249': { addItem: false, pre: { N: 'Pas de problème, tu peux en prendre' }, post: unePost },
    '250': { addItem: false, pre: { N: 'Tu peux le prendre', M: 'Tu peux le prendre', F: 'Tu peux la prendre' }, post: sPost },
    '251': { addItem: false, pre: { N: 'Oui, tu peux le prendre', M: 'Oui, tu peux le prendre', F: 'Oui, tu peux la prendre' }, post: sPost },
    '252': { addItem: false, pre: { N: 'Ouais, tu peux le prendre', M: 'Ouais, tu peux le prendre', F: 'Ouais, tu peux la prendre' }, post: sPost },
    '253': { addItem: false, pre: { N: 'Tiens, tu peux le prendre', M: 'Tiens, tu peux le prendre', F: 'Tiens, tu peux la prendre' }, post: sPost },
    '254': {
      addItem: false,
      pre: { N: "T'as de la chance, tu peux le prendre", M: "T'as de la chance, tu peux le prendre", F: "T'as de la chance, tu peux la prendre" },
      post: sPost,
    },
    '255': {
      addItem: false,
      pre: { N: "C'est vrai, tu peux le prendre", M: "C'est vrai, tu peux le prendre", F: "C'est vrai, tu peux la prendre" },
      post: sPost,
    },
    '256': { addItem: false, pre: { N: 'En effet, tu peux le prendre', M: 'En effet, tu peux le prendre', F: 'En effet, tu peux la prendre' }, post: sPost },
    '257': {
      addItem: false,
      pre: { N: "T'as raison, tu peux le prendre", M: "T'as raison, tu peux le prendre", F: "T'as raison, tu peux la prendre" },
      post: sPost,
    },
    '258': { addItem: false, pre: { N: 'Bien sûr, tu peux le prendre', M: 'Bien sûr, tu peux le prendre', F: 'Bien sûr, tu peux la prendre' }, post: sPost },
    '259': {
      addItem: false,
      pre: { N: 'Pas de problème, tu peux le prendre', M: 'Pas de problème, tu peux le prendre', F: 'Pas de problème, tu peux la prendre' },
      post: sPost,
    },
    '260': { addItem: false, pre: { N: "C'est ton jour de chance" }, post: sPost },
    '261': { addItem: false, pre: { N: "Oui, c'est ton jour de chance" }, post: sPost },
    '262': { addItem: false, pre: { N: "Ouais, c'est ton jour de chance" }, post: sPost },
    '263': { addItem: false, pre: { N: "C'est ton jour de chance" }, post: tiens },
    '264': { addItem: false, pre: { N: "C'est vrai, c'est ton jour de chance" }, post: sPost },
    '265': { addItem: false, pre: { N: "En effet, c'est ton jour de chance" }, post: sPost },
    '266': { addItem: false, pre: { N: "T'as raison, c'est ton jour de chance" }, post: sPost },
    '267': { addItem: false, pre: { N: "Bien sûr, c'est ton jour de chance" }, post: sPost },
    '268': { addItem: false, pre: { N: "Pas de problème, c'est ton jour de chance" }, post: sPost },
    '269': { addItem: false, pre: { N: 'Ça je peux' }, post: sPost },
    '270': { addItem: false, pre: { N: 'Oui, ça je peux' }, post: sPost },
    '271': { addItem: false, pre: { N: 'Ouais, ça je peux' }, post: sPost },
    '272': { addItem: false, pre: { N: 'Ça je peux' }, post: tiens },
    '273': { addItem: false, pre: { N: "T'as de la chance, ça je peux" }, post: sPost },
    '274': { addItem: false, pre: { N: "C'est vrai, ça je peux" }, post: sPost },
    '275': { addItem: false, pre: { N: 'En effet, ça je peux' }, post: sPost },
    '276': { addItem: false, pre: { N: "T'as raison, ça je peux" }, post: sPost },
    '277': { addItem: false, pre: { N: 'Bien sûr, ça je peux' }, post: sPost },
    '278': { addItem: false, pre: { N: 'Pas de problème, ça je peux' }, post: sPost },
    '279': { addItem: false, pre: { N: 'En plein dans le 1000' }, post: sPost },
  },
  n: {
    '1': { addItem: false, pre: { N: 'Non' }, post: sPost },
    '2': { addItem: false, pre: { N: 'Désolé', M: 'Désolé', F: 'Désolée' }, post: sPost },
    '3': { addItem: false, pre: { N: 'Non, désolé', M: 'Non, désolé', F: 'Non, désolée' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Pas de chance' }, post: sPost },
    '5': { addItem: false, pre: { N: "C'est bête" }, post: sPost },
    '6': { addItem: false, pre: { N: 'Et non' }, post: sPost },
    '7': { addItem: false, pre: { N: "C'est ballot" }, post: sPost },
    '8': { addItem: false, pre: { N: 'Pas de bol' }, post: sPost },
    '9': { addItem: false, pre: { N: 'Dommage' }, post: sPost },
    '10': { addItem: false, pre: { N: 'Tu te trompes' }, post: sPost },
    '11': { addItem: false, pre: { N: 'Pioche' }, post: sPost },
    '12': { addItem: false, pre: { N: 'Non, pioche' }, post: sPost },
    '13': { addItem: false, pre: { N: 'Désolé, pioche', M: 'Désolé, pioche', F: 'Désolée, pioche' }, post: sPost },
    '14': { addItem: false, pre: { N: 'Pas de chance, pioche' }, post: sPost },
    '15': { addItem: false, pre: { N: "C'est bête, pioche" }, post: sPost },
    '16': { addItem: false, pre: { N: "C'est ballot, pioche" }, post: sPost },
    '17': { addItem: false, pre: { N: 'Pas de bol, pioche' }, post: sPost },
    '18': { addItem: false, pre: { N: 'Dommage, pioche' }, post: sPost },
    '19': { addItem: false, pre: { N: 'Et non, pioche' }, post: sPost },
    '20': { addItem: false, pre: { N: 'Tu te trompes, pioche' }, post: sPost },
    '21': { addItem: false, pre: { N: "J'en ai pas, pioche" }, post: sPost },
    '22': { addItem: false, pre: { N: 'Je peux pas, pioche' }, post: sPost },
    '23': { addItem: false, pre: { N: 'Il faut que tu pioches' }, post: sPost },
    '24': { addItem: false, pre: { N: 'Non, il faut que tu pioches' }, post: sPost },
    '25': {
      addItem: false,
      pre: { N: 'Désolé, il faut que tu pioches', M: 'Désolé, il faut que tu pioches', F: 'Désolée, il faut que tu pioches' },
      post: sPost,
    },
    '26': { addItem: false, pre: { N: 'Pas de chance, il faut que tu pioches' }, post: sPost },
    '27': { addItem: false, pre: { N: "C'est bête, il faut que tu pioches" }, post: sPost },
    '28': { addItem: false, pre: { N: "C'est ballot, il faut que tu pioches" }, post: sPost },
    '29': { addItem: false, pre: { N: 'Pas de bol, il faut que tu pioches' }, post: sPost },
    '30': { addItem: false, pre: { N: 'Dommage, il faut que tu pioches' }, post: sPost },
    '31': { addItem: false, pre: { N: 'Et non, il faut que tu pioches' }, post: sPost },
    '32': { addItem: false, pre: { N: 'Tu te trompes, il faut que tu pioches' }, post: sPost },
    '33': { addItem: false, pre: { N: "J'en ai pas, il faut que tu pioches" }, post: sPost },
    '34': { addItem: false, pre: { N: 'Je peux pas, il faut que tu pioches' }, post: sPost },
    '35': { addItem: false, pre: { N: "On dirait qu'il faut que tu pioches" }, post: sPost },
    '36': { addItem: false, pre: { N: "Non, on dirait qu'il faut que tu pioches" }, post: sPost },
    '37': {
      addItem: false,
      pre: {
        N: "Désolé, on dirait qu'il faut que tu pioches",
        M: "Désolé, on dirait qu'il faut que tu pioches",
        F: "Désolée, on dirait qu'il faut que tu pioches",
      },
      post: sPost,
    },
    '38': { addItem: false, pre: { N: "Pas de chance, on dirait qu'il faut que tu pioches" }, post: sPost },
    '39': { addItem: false, pre: { N: "C'est bête, on dirait qu'il faut que tu pioches" }, post: sPost },
    '40': { addItem: false, pre: { N: "C'est ballot, on dirait qu'il faut que tu pioches" }, post: sPost },
    '41': { addItem: false, pre: { N: "Pas de bol, on dirait qu'il faut que tu pioches" }, post: sPost },
    '42': { addItem: false, pre: { N: "Dommage, on dirait qu'il faut que tu pioches" }, post: sPost },
    '43': { addItem: false, pre: { N: "Et non, on dirait qu'il faut que tu pioches" }, post: sPost },
    '44': { addItem: false, pre: { N: "Tu te trompes, on dirait qu'il faut que tu pioches" }, post: sPost },
    '45': { addItem: false, pre: { N: "J'en ai pas, on dirait qu'il faut que tu pioches" }, post: sPost },
    '46': { addItem: false, pre: { N: "Je peux pas, on dirait qu'il faut que tu pioches" }, post: sPost },
    '47': { addItem: false, pre: { N: 'Tu vas devoir piocher' }, post: sPost },
    '48': { addItem: false, pre: { N: 'Non, tu vas devoir piocher' }, post: sPost },
    '49': { addItem: false, pre: { N: 'Désolé, tu vas devoir piocher', M: 'Désolé, tu vas devoir piocher', F: 'Désolée, tu vas devoir piocher' }, post: sPost },
    '50': { addItem: false, pre: { N: 'Pas de chance, tu vas devoir piocher' }, post: sPost },
    '51': { addItem: false, pre: { N: "C'est bête, tu vas devoir piocher" }, post: sPost },
    '52': { addItem: false, pre: { N: "C'est ballot, tu vas devoir piocher" }, post: sPost },
    '53': { addItem: false, pre: { N: 'Pas de bol, tu vas devoir piocher' }, post: sPost },
    '54': { addItem: false, pre: { N: 'Dommage, tu vas devoir piocher' }, post: sPost },
    '55': { addItem: false, pre: { N: 'Et non, tu vas devoir piocher' }, post: sPost },
    '56': { addItem: false, pre: { N: 'Tu te trompes, tu vas devoir piocher' }, post: sPost },
    '57': { addItem: false, pre: { N: "J'en ai pas, tu vas devoir piocher" }, post: sPost },
    '58': { addItem: false, pre: { N: 'Je peux pas, tu vas devoir piocher' }, post: sPost },
    '59': { addItem: false, pre: { N: 'On dirait que tu vas devoir piocher' }, post: sPost },
    '60': { addItem: false, pre: { N: 'Non, on dirait que tu vas devoir piocher' }, post: sPost },
    '61': {
      addItem: false,
      pre: {
        N: 'Désolé, on dirait que tu vas devoir piocher',
        M: 'Désolé, on dirait que tu vas devoir piocher',
        F: 'Désolée, on dirait que tu vas devoir piocher',
      },
      post: sPost,
    },
    '62': { addItem: false, pre: { N: 'Pas de chance, on dirait que tu vas devoir piocher' }, post: sPost },
    '63': { addItem: false, pre: { N: "C'est bête, on dirait que tu vas devoir piocher" }, post: sPost },
    '64': { addItem: false, pre: { N: "C'est ballot, on dirait que tu vas devoir piocher" }, post: sPost },
    '65': { addItem: false, pre: { N: 'Pas de bol, on dirait que tu vas devoir piocher' }, post: sPost },
    '66': { addItem: false, pre: { N: 'Dommage, on dirait que tu vas devoir piocher' }, post: sPost },
    '67': { addItem: false, pre: { N: 'Et non, on dirait que tu vas devoir piocher' }, post: sPost },
    '68': { addItem: false, pre: { N: 'Tu te trompes, on dirait que tu vas devoir piocher' }, post: sPost },
    '69': { addItem: false, pre: { N: "J'en ai pas, on dirait que tu vas devoir piocher" }, post: sPost },
    '70': { addItem: false, pre: { N: 'Je peux pas, on dirait que tu vas devoir piocher' }, post: sPost },
    '71': { addItem: true, pre: { N: "J'ai pas de" }, post: sPost },
    '72': { addItem: true, pre: { N: "Non, j'ai pas de" }, post: sPost },
    '73': { addItem: true, pre: { N: "Désolé, j'ai pas de", M: "Désolé, j'ai pas de", F: "Désolée, j'ai pas de" }, post: sPost },
    '74': { addItem: true, pre: { N: "Pas de chance, j'ai pas de" }, post: sPost },
    '75': { addItem: true, pre: { N: "C'est bête, j'ai pas de" }, post: sPost },
    '76': { addItem: true, pre: { N: "C'est ballot, j'ai pas de" }, post: sPost },
    '77': { addItem: true, pre: { N: "Pas de bol, j'ai pas de" }, post: sPost },
    '78': { addItem: true, pre: { N: "Dommage, j'ai pas de" }, post: sPost },
    '79': { addItem: true, pre: { N: "Et non, j'ai pas de" }, post: sPost },
    '80': { addItem: true, pre: { N: "Tu te trompes, j'ai pas de" }, post: sPost },
    '81': { addItem: true, pre: { N: "Je peux pas, j'ai pas de" }, post: sPost },
    '82': { addItem: false, pre: { N: "J'en ai pas" }, post: sPost },
    '83': { addItem: false, pre: { N: "Non, j'en ai pas" }, post: sPost },
    '84': { addItem: false, pre: { N: "Désolé, j'en ai pas", M: "Désolé, j'en ai pas", F: "Désolée, j'en ai pas" }, post: sPost },
    '85': { addItem: false, pre: { N: "Pas de chance, j'en ai pas" }, post: sPost },
    '86': { addItem: false, pre: { N: "C'est bête, j'en ai pas" }, post: sPost },
    '87': { addItem: false, pre: { N: "C'est ballot, j'en ai pas" }, post: sPost },
    '88': { addItem: false, pre: { N: "Pas de bol, j'en ai pas" }, post: sPost },
    '89': { addItem: false, pre: { N: "Dommage, j'en ai pas" }, post: sPost },
    '90': { addItem: false, pre: { N: "Et non, j'en ai pas" }, post: sPost },
    '91': { addItem: false, pre: { N: "Tu te trompes, j'en ai pas" }, post: sPost },
    '92': { addItem: false, pre: { N: "Je peux pas, j'en ai pas" }, post: sPost },
    '93': { addItem: true, pre: { N: "Je n'ai pas de" }, post: sPost },
    '94': { addItem: true, pre: { N: "Non, je n'ai pas de" }, post: sPost },
    '95': { addItem: true, pre: { N: "Désolé, je n'ai pas de", M: "Désolé, je n'ai pas de", F: "Désolée, je n'ai pas de" }, post: sPost },
    '96': { addItem: true, pre: { N: "Pas de chance, je n'ai pas de" }, post: sPost },
    '97': { addItem: true, pre: { N: "C'est bête, je n'ai pas de" }, post: sPost },
    '98': { addItem: true, pre: { N: "C'est ballot, je n'ai pas de" }, post: sPost },
    '99': { addItem: true, pre: { N: "Pas de bol, je n'ai pas de" }, post: sPost },
    '100': { addItem: true, pre: { N: "Dommage, je n'ai pas de" }, post: sPost },
    '101': { addItem: true, pre: { N: "Et non, je n'ai pas de" }, post: sPost },
    '102': { addItem: true, pre: { N: "Tu te trompes, je n'ai pas de" }, post: sPost },
    '103': { addItem: true, pre: { N: "Je peux pas, je n'ai pas de" }, post: sPost },
    '104': { addItem: false, pre: { N: "Je n'en ai pas" }, post: sPost },
    '105': { addItem: false, pre: { N: "Non, je n'en ai pas" }, post: sPost },
    '106': { addItem: false, pre: { N: "Désolé, je n'en ai pas", M: "Désolé, je n'en ai pas", F: "Désolée, je n'en ai pas" }, post: sPost },
    '107': { addItem: false, pre: { N: "Pas de chance, je n'en ai pas" }, post: sPost },
    '108': { addItem: false, pre: { N: "C'est bête, je n'en ai pas" }, post: sPost },
    '109': { addItem: false, pre: { N: "C'est ballot, je n'en ai pas" }, post: sPost },
    '110': { addItem: false, pre: { N: "Pas de bol, je n'en ai pas" }, post: sPost },
    '111': { addItem: false, pre: { N: "Dommage, je n'en ai pas" }, post: sPost },
    '112': { addItem: false, pre: { N: "Et non, je n'en ai pas" }, post: sPost },
    '113': { addItem: false, pre: { N: "Tu te trompes, je n'en ai pas" }, post: sPost },
    '114': { addItem: false, pre: { N: "Je peux pas, je n'en ai pas" }, post: sPost },
    '115': { addItem: false, pre: { N: 'Je peux pas' }, post: sPost },
    '116': { addItem: false, pre: { N: 'Non, je peux pas' }, post: sPost },
    '117': { addItem: false, pre: { N: 'Désolé, je peux pas', M: 'Désolé, je peux pas', F: 'Désolée, je peux pas' }, post: sPost },
    '118': { addItem: false, pre: { N: 'Pas de chance, je peux pas' }, post: sPost },
    '119': { addItem: false, pre: { N: "C'est bête, je peux pas" }, post: sPost },
    '120': { addItem: false, pre: { N: "C'est ballot, je peux pas" }, post: sPost },
    '121': { addItem: false, pre: { N: 'Pas de bol, je peux pas' }, post: sPost },
    '122': { addItem: false, pre: { N: 'Dommage, je peux pas' }, post: sPost },
    '123': { addItem: false, pre: { N: 'Et non, je peux pas' }, post: sPost },
    '124': { addItem: false, pre: { N: 'Tu te trompes, je peux pas' }, post: sPost },
    '125': { addItem: false, pre: { N: 'Je peux rien faire pour toi' }, post: sPost },
    '126': { addItem: false, pre: { N: 'Non, je peux rien faire pour toi' }, post: sPost },
    '127': {
      addItem: false,
      pre: { N: 'Désolé, je peux rien faire pour toi', M: 'Désolé, je peux rien faire pour toi', F: 'Désolée, je peux rien faire pour toi' },
      post: sPost,
    },
    '128': { addItem: false, pre: { N: 'Pas de chance, je peux rien faire pour toi' }, post: sPost },
    '129': { addItem: false, pre: { N: "C'est bête, je peux rien faire pour toi" }, post: sPost },
    '130': { addItem: false, pre: { N: "C'est ballot, je peux rien faire pour toi" }, post: sPost },
    '131': { addItem: false, pre: { N: 'Pas de bol, je peux rien faire pour toi' }, post: sPost },
    '132': { addItem: false, pre: { N: 'Dommage, je peux rien faire pour toi' }, post: sPost },
    '133': { addItem: false, pre: { N: 'Et non, je peux rien faire pour toi' }, post: sPost },
    '134': { addItem: false, pre: { N: 'Tu te trompes, je peux rien faire pour toi' }, post: sPost },
    '135': { addItem: false, pre: { N: "Je peux rien faire pour toi, j'en ai pas" }, post: sPost },
    '136': { addItem: false, pre: { N: 'Je ne peux rien faire pour toi' }, post: sPost },
    '137': { addItem: false, pre: { N: 'Non, je ne peux rien faire pour toi' }, post: sPost },
    '138': {
      addItem: false,
      pre: { N: 'Désolé, je ne peux rien faire pour toi', M: 'Désolé, je ne peux rien faire pour toi', F: 'Désolée, je ne peux rien faire pour toi' },
      post: sPost,
    },
    '139': { addItem: false, pre: { N: 'Pas de chance, je ne peux rien faire pour toi' }, post: sPost },
    '140': { addItem: false, pre: { N: "C'est bête, je ne peux rien faire pour toi" }, post: sPost },
    '141': { addItem: false, pre: { N: "C'est ballot, je ne peux rien faire pour toi" }, post: sPost },
    '142': { addItem: false, pre: { N: 'Pas de bol, je ne peux rien faire pour toi' }, post: sPost },
    '143': { addItem: false, pre: { N: 'Dommage, je ne peux rien faire pour toi' }, post: sPost },
    '144': { addItem: false, pre: { N: 'Et non, je ne peux rien faire pour toi' }, post: sPost },
    '145': { addItem: false, pre: { N: 'Tu te trompes, je ne peux rien faire pour toi' }, post: sPost },
    '146': { addItem: false, pre: { N: "Je ne peux rien faire pour toi, j'en ai pas" }, post: sPost },
    '147': { addItem: false, pre: { N: "J'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '148': { addItem: false, pre: { N: "Non, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '149': {
      addItem: false,
      pre: {
        N: "Désolé, j'aimerais pouvoir t'aider mais j'en ai pas",
        M: "Désolé, j'aimerais pouvoir t'aider mais j'en ai pas",
        F: "Désolée, j'aimerais pouvoir t'aider mais j'en ai pas",
      },
      post: sPost,
    },
    '150': { addItem: false, pre: { N: "Pas de chance, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '151': { addItem: false, pre: { N: "C'est bête, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '152': { addItem: false, pre: { N: "C'est ballot, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '153': { addItem: false, pre: { N: "Pas de bol, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '154': { addItem: false, pre: { N: "Dommage, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '155': { addItem: false, pre: { N: "Et non, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '156': { addItem: false, pre: { N: "Tu te trompes, j'aimerais pouvoir t'aider mais j'en ai pas" }, post: sPost },
    '157': { addItem: true, pre: { N: "J'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '158': { addItem: true, pre: { N: "Non, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '159': {
      addItem: true,
      pre: {
        N: "Désolé, j'aimerais pouvoir t'aider mais j'ai pas de",
        M: "Désolé, j'aimerais pouvoir t'aider mais j'ai pas de",
        F: "Désolée, j'aimerais pouvoir t'aider mais j'ai pas de",
      },
      post: sPost,
    },
    '160': { addItem: true, pre: { N: "Pas de chance, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '161': { addItem: true, pre: { N: "C'est bête, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '162': { addItem: true, pre: { N: "C'est ballot, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '163': { addItem: true, pre: { N: "Pas de bol, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '164': { addItem: true, pre: { N: "Dommage, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '165': { addItem: true, pre: { N: "Et non, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '166': { addItem: true, pre: { N: "Tu te trompes, j'aimerais pouvoir t'aider mais j'ai pas de" }, post: sPost },
    '167': { addItem: true, pre: { N: "J'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '168': { addItem: true, pre: { N: "Non, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '169': {
      addItem: true,
      pre: {
        N: "Désolé, j'aimerais pouvoir t'aider mais je n'ai pas de",
        M: "Désolé, j'aimerais pouvoir t'aider mais je n'ai pas de",
        F: "Désolée, j'aimerais pouvoir t'aider mais je n'ai pas de",
      },
      post: sPost,
    },
    '170': { addItem: true, pre: { N: "Pas de chance, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '171': { addItem: true, pre: { N: "C'est bête, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '172': { addItem: true, pre: { N: "C'est ballot, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '173': { addItem: true, pre: { N: "Pas de bol, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '174': { addItem: true, pre: { N: "Dommage, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '175': { addItem: true, pre: { N: "Et non, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '176': { addItem: true, pre: { N: "Tu te trompes, j'aimerais pouvoir t'aider mais je n'ai pas de" }, post: sPost },
    '177': { addItem: false, pre: { N: "J'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '178': { addItem: false, pre: { N: "Non, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '179': {
      addItem: false,
      pre: {
        N: "Désolé, j'aimerais pouvoir t'aider mais je n'en ai pas",
        M: "Désolé, j'aimerais pouvoir t'aider mais je n'en ai pas",
        F: "Désolée, j'aimerais pouvoir t'aider mais je n'en ai pas",
      },
      post: sPost,
    },
    '180': { addItem: false, pre: { N: "Pas de chance, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '181': { addItem: false, pre: { N: "C'est bête, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '182': { addItem: false, pre: { N: "C'est ballot, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '183': { addItem: false, pre: { N: "Pas de bol, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '184': { addItem: false, pre: { N: "Dommage, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '185': { addItem: false, pre: { N: "Et non, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '186': { addItem: false, pre: { N: "Tu te trompes, j'aimerais pouvoir t'aider mais je n'en ai pas" }, post: sPost },
    '187': { addItem: false, pre: { N: "Je peux pas t'en donner" }, post: sPost },
    '188': { addItem: false, pre: { N: "Non, je peux pas t'en donner" }, post: sPost },
    '189': {
      addItem: false,
      pre: { N: "Désolé, je peux pas t'en donner", M: "Désolé, je peux pas t'en donner", F: "Désolée, je peux pas t'en donner" },
      post: sPost,
    },
    '190': { addItem: false, pre: { N: "Pas de chance, je peux pas t'en donner" }, post: sPost },
    '191': { addItem: false, pre: { N: "C'est bête, je peux pas t'en donner" }, post: sPost },
    '192': { addItem: false, pre: { N: "C'est ballot, je peux pas t'en donner" }, post: sPost },
    '193': { addItem: false, pre: { N: "Pas de bol, je peux pas t'en donner" }, post: sPost },
    '194': { addItem: false, pre: { N: "Dommage, je peux pas t'en donner" }, post: sPost },
    '195': { addItem: false, pre: { N: "Et non, je peux pas t'en donner" }, post: sPost },
    '196': { addItem: false, pre: { N: "Tu te trompes, je peux pas t'en donner" }, post: sPost },
    '197': { addItem: false, pre: { N: "Je peux pas t'en donner, j'en ai pas" }, post: sPost },
    '198': { addItem: false, pre: { N: "Je ne peux pas t'en donner" }, post: sPost },
    '199': { addItem: false, pre: { N: "Non, je ne peux pas t'en donner" }, post: sPost },
    '200': {
      addItem: false,
      pre: { N: "Désolé, je ne peux pas t'en donner", M: "Désolé, je ne peux pas t'en donner", F: "Désolée, je ne peux pas t'en donner" },
      post: sPost,
    },
    '201': { addItem: false, pre: { N: "Pas de chance, je ne peux pas t'en donner" }, post: sPost },
    '202': { addItem: false, pre: { N: "C'est bête, je ne peux pas t'en donner" }, post: sPost },
    '203': { addItem: false, pre: { N: "C'est ballot, je ne peux pas t'en donner" }, post: sPost },
    '204': { addItem: false, pre: { N: "Pas de bol, je ne peux pas t'en donner" }, post: sPost },
    '205': { addItem: false, pre: { N: "Dommage, je ne peux pas t'en donner" }, post: sPost },
    '206': { addItem: false, pre: { N: "Et non, je ne peux pas t'en donner" }, post: sPost },
    '207': { addItem: false, pre: { N: "Tu te trompes, je ne peux pas t'en donner" }, post: sPost },
    '208': { addItem: false, pre: { N: "Je ne peux pas t'en donner, j'en ai pas" }, post: sPost },

    '209': {
      addItem: false,
      pre: {
        N: "Je t'en aurais bien donné un si j'en avais un",
        M: "Je t'en aurais bien donné un si j'en avais un",
        F: "Je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '210': {
      addItem: false,
      pre: {
        N: "Non, je t'en aurais bien donné un si j'en avais un",
        M: "Non, je t'en aurais bien donné un si j'en avais un",
        F: "Non, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '211': {
      addItem: false,
      pre: {
        N: "Désolé, je t'en aurais bien donné un si j'en avais un",
        M: "Désolé, je t'en aurais bien donné un si j'en avais un",
        F: "Désolée, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '212': {
      addItem: false,
      pre: {
        N: "Pas de chance, je t'en aurais bien donné un si j'en avais un",
        M: "Pas de chance, je t'en aurais bien donné un si j'en avais un",
        F: "Pas de chance, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '213': {
      addItem: false,
      pre: {
        N: "C'est bête, je t'en aurais bien donné un si j'en avais un",
        M: "C'est bête, je t'en aurais bien donné un si j'en avais un",
        F: "C'est bête, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '214': {
      addItem: false,
      pre: {
        N: "C'est ballot, je t'en aurais bien donné un si j'en avais un",
        M: "C'est ballot, je t'en aurais bien donné un si j'en avais un",
        F: "C'est ballot, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '215': {
      addItem: false,
      pre: {
        N: "Pas de bol, je t'en aurais bien donné un si j'en avais un",
        M: "Pas de bol, je t'en aurais bien donné un si j'en avais un",
        F: "Pas de bol, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '216': {
      addItem: false,
      pre: {
        N: "Dommage, je t'en aurais bien donné un si j'en avais un",
        M: "Dommage, je t'en aurais bien donné un si j'en avais un",
        F: "Dommage, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '217': {
      addItem: false,
      pre: {
        N: "Et non, je t'en aurais bien donné un si j'en avais un",
        M: "Et non, je t'en aurais bien donné un si j'en avais un",
        F: "Et non, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '218': {
      addItem: false,
      pre: {
        N: "Tu te trompes, je t'en aurais bien donné un si j'en avais un",
        M: "Tu te trompes, je t'en aurais bien donné un si j'en avais un",
        F: "Tu te trompes, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '219': {
      addItem: false,
      pre: {
        N: "J'en ai pas, je t'en aurais bien donné un si j'en avais un",
        M: "J'en ai pas, je t'en aurais bien donné un si j'en avais un",
        F: "J'en ai pas, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '220': {
      addItem: false,
      pre: {
        N: "Je peux pas, je t'en aurais bien donné un si j'en avais un",
        M: "Je peux pas, je t'en aurais bien donné un si j'en avais un",
        F: "Je peux pas, je t'en aurais bien donné un si j'en avais une",
      },
      post: sPost,
    },
    '221': {
      addItem: false,
      pre: {
        N: "Je t'en aurais donné un si j'en avais un",
        M: "Je t'en aurais donné un si j'en avais un",
        F: "Je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '222': {
      addItem: false,
      pre: {
        N: "Non, je t'en aurais donné un si j'en avais un",
        M: "Non, je t'en aurais donné un si j'en avais un",
        F: "Non, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '223': {
      addItem: false,
      pre: {
        N: "Désolé, je t'en aurais donné un si j'en avais un",
        M: "Désolé, je t'en aurais donné un si j'en avais un",
        F: "Désolée, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '224': {
      addItem: false,
      pre: {
        N: "Pas de chance, je t'en aurais donné un si j'en avais un",
        M: "Pas de chance, je t'en aurais donné un si j'en avais un",
        F: "Pas de chance, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '225': {
      addItem: false,
      pre: {
        N: "C'est bête, je t'en aurais donné un si j'en avais un",
        M: "C'est bête, je t'en aurais donné un si j'en avais un",
        F: "C'est bête, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '226': {
      addItem: false,
      pre: {
        N: "C'est ballot, je t'en aurais donné un si j'en avais un",
        M: "C'est ballot, je t'en aurais donné un si j'en avais un",
        F: "C'est ballot, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '227': {
      addItem: false,
      pre: {
        N: "Pas de bol, je t'en aurais donné un si j'en avais un",
        M: "Pas de bol, je t'en aurais donné un si j'en avais un",
        F: "Pas de bol, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '228': {
      addItem: false,
      pre: {
        N: "Dommage, je t'en aurais donné un si j'en avais un",
        M: "Dommage, je t'en aurais donné un si j'en avais un",
        F: "Dommage, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '229': {
      addItem: false,
      pre: {
        N: "Et non, je t'en aurais donné un si j'en avais un",
        M: "Et non, je t'en aurais donné un si j'en avais un",
        F: "Et non, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '230': {
      addItem: false,
      pre: {
        N: "Tu te trompes, je t'en aurais donné un si j'en avais un",
        M: "Tu te trompes, je t'en aurais donné un si j'en avais un",
        F: "Tu te trompes, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '231': {
      addItem: false,
      pre: {
        N: "J'en ai pas, je t'en aurais donné un si j'en avais un",
        M: "J'en ai pas, je t'en aurais donné un si j'en avais un",
        F: "J'en ai pas, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '232': {
      addItem: false,
      pre: {
        N: "Je peux pas, je t'en aurais donné un si j'en avais un",
        M: "Je peux pas, je t'en aurais donné un si j'en avais un",
        F: "Je peux pas, je t'en aurais donné un si j'en avais une",
      },
      post: sPost,
    },
    '233': {
      addItem: false,
      pre: { N: "Je t'en aurais donné un si j'en avais", M: "Je t'en aurais donné un si j'en avais", F: "Je t'en aurais donné une si j'en avais" },
      post: sPost,
    },
    '234': {
      addItem: false,
      pre: {
        N: "Non, je t'en aurais donné un si j'en avais",
        M: "Non, je t'en aurais donné un si j'en avais",
        F: "Non, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '235': {
      addItem: false,
      pre: {
        N: "Désolé, je t'en aurais donné un si j'en avais",
        M: "Désolé, je t'en aurais donné un si j'en avais",
        F: "Désolée, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '236': {
      addItem: false,
      pre: {
        N: "Pas de chance, je t'en aurais donné un si j'en avais",
        M: "Pas de chance, je t'en aurais donné un si j'en avais",
        F: "Pas de chance, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '237': {
      addItem: false,
      pre: {
        N: "C'est bête, je t'en aurais donné un si j'en avais",
        M: "C'est bête, je t'en aurais donné un si j'en avais",
        F: "C'est bête, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '238': {
      addItem: false,
      pre: {
        N: "C'est ballot, je t'en aurais donné un si j'en avais",
        M: "C'est ballot, je t'en aurais donné un si j'en avais",
        F: "C'est ballot, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '239': {
      addItem: false,
      pre: {
        N: "Pas de bol, je t'en aurais donné un si j'en avais",
        M: "Pas de bol, je t'en aurais donné un si j'en avais",
        F: "Pas de bol, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '240': {
      addItem: false,
      pre: {
        N: "Dommage, je t'en aurais donné un si j'en avais",
        M: "Dommage, je t'en aurais donné un si j'en avais",
        F: "Dommage, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '241': {
      addItem: false,
      pre: {
        N: "Et non, je t'en aurais donné un si j'en avais",
        M: "Et non, je t'en aurais donné un si j'en avais",
        F: "Et non, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '242': {
      addItem: false,
      pre: {
        N: "Tu te trompes, je t'en aurais donné un si j'en avais",
        M: "Tu te trompes, je t'en aurais donné un si j'en avais",
        F: "Tu te trompes, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '243': {
      addItem: false,
      pre: {
        N: "J'en ai pas, je t'en aurais donné un si j'en avais",
        M: "J'en ai pas, je t'en aurais donné un si j'en avais",
        F: "J'en ai pas, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '244': {
      addItem: false,
      pre: {
        N: "Je peux pas, je t'en aurais donné un si j'en avais",
        M: "Je peux pas, je t'en aurais donné un si j'en avais",
        F: "Je peux pas, je t'en aurais donné une si j'en avais",
      },
      post: sPost,
    },
    '245': {
      addItem: false,
      pre: { N: "Je t'en aurais donné un si je pouvais", M: "Je t'en aurais donné un si je pouvais", F: "Je t'en aurais donné une si je pouvais" },
      post: sPost,
    },
    '246': {
      addItem: false,
      pre: {
        N: "Non, je t'en aurais donné un si je pouvais",
        M: "Non, je t'en aurais donné un si je pouvais",
        F: "Non, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '247': {
      addItem: false,
      pre: {
        N: "Désolé, je t'en aurais donné un si je pouvais",
        M: "Désolé, je t'en aurais donné un si je pouvais",
        F: "Désolée, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '248': {
      addItem: false,
      pre: {
        N: "Pas de chance, je t'en aurais donné un si je pouvais",
        M: "Pas de chance, je t'en aurais donné un si je pouvais",
        F: "Pas de chance, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '249': {
      addItem: false,
      pre: {
        N: "C'est bête, je t'en aurais donné un si je pouvais",
        M: "C'est bête, je t'en aurais donné un si je pouvais",
        F: "C'est bête, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '250': {
      addItem: false,
      pre: {
        N: "C'est ballot, je t'en aurais donné un si je pouvais",
        M: "C'est ballot, je t'en aurais donné un si je pouvais",
        F: "C'est ballot, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '251': {
      addItem: false,
      pre: {
        N: "Pas de bol, je t'en aurais donné un si je pouvais",
        M: "Pas de bol, je t'en aurais donné un si je pouvais",
        F: "Pas de bol, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '252': {
      addItem: false,
      pre: {
        N: "Dommage, je t'en aurais donné un si je pouvais",
        M: "Dommage, je t'en aurais donné un si je pouvais",
        F: "Dommage, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '253': {
      addItem: false,
      pre: {
        N: "Et non, je t'en aurais donné un si je pouvais",
        M: "Et non, je t'en aurais donné un si je pouvais",
        F: "Et non, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '254': {
      addItem: false,
      pre: {
        N: "Tu te trompes, je t'en aurais donné un si je pouvais",
        M: "Tu te trompes, je t'en aurais donné un si je pouvais",
        F: "Tu te trompes, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '255': {
      addItem: false,
      pre: {
        N: "J'en ai pas, je t'en aurais donné un si je pouvais",
        M: "J'en ai pas, je t'en aurais donné un si je pouvais",
        F: "J'en ai pas, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '256': {
      addItem: false,
      pre: {
        N: "Je peux pas, je t'en aurais donné un si je pouvais",
        M: "Je peux pas, je t'en aurais donné un si je pouvais",
        F: "Je peux pas, je t'en aurais donné une si je pouvais",
      },
      post: sPost,
    },
    '257': {
      addItem: false,
      pre: {
        N: "Je t'en aurais donné un si c'était possible",
        M: "Je t'en aurais donné un si c'était possible",
        F: "Je t'en aurais donné une si c'eétait possible",
      },
      post: sPost,
    },
    '258': {
      addItem: false,
      pre: {
        N: "Non, je t'en aurais donné un si c'était possible",
        M: "Non, je t'en aurais donné un si c'était possible",
        F: "Non, je t'en aurais donné une si c'eétait possible",
      },
      post: sPost,
    },
    '259': {
      addItem: false,
      pre: {
        N: "Désolé, je t'en aurais donné un si c'était possible",
        M: "Désolé, je t'en aurais donné un si c'était possible",
        F: "Désolée, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '260': {
      addItem: false,
      pre: {
        N: "Pas de chance, je t'en aurais donné un si c'était possible",
        M: "Pas de chance, je t'en aurais donné un si c'était possible",
        F: "Pas de chance, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '261': {
      addItem: false,
      pre: {
        N: "C'est bête, je t'en aurais donné un si c'était possible",
        M: "C'est bête, je t'en aurais donné un si c'était possible",
        F: "C'est bête, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '262': {
      addItem: false,
      pre: {
        N: "C'est ballot, je t'en aurais donné un si c'était possible",
        M: "C'est ballot, je t'en aurais donné un si c'était possible",
        F: "C'est ballot, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '263': {
      addItem: false,
      pre: {
        N: "Pas de bol, je t'en aurais donné un si c'était possible",
        M: "Pas de bol, je t'en aurais donné un si c'était possible",
        F: "Pas de bol, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '264': {
      addItem: false,
      pre: {
        N: "Dommage, je t'en aurais donné un si c'était possible",
        M: "Dommage, je t'en aurais donné un si c'était possible",
        F: "Dommage, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '265': {
      addItem: false,
      pre: {
        N: "Et non, je t'en aurais donné un si c'était possible",
        M: "Et non, je t'en aurais donné un si c'était possible",
        F: "Et non, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '266': {
      addItem: false,
      pre: {
        N: "Tu te trompes, je t'en aurais donné un si c'était possible",
        M: "Tu te trompes, je t'en aurais donné un si c'était possible",
        F: "Tu te trompes, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '267': {
      addItem: false,
      pre: {
        N: "J'en ai pas, je t'en aurais donné un si c'était possible",
        M: "J'en ai pas, je t'en aurais donné un si c'était possible",
        F: "J'en ai pas, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '268': {
      addItem: false,
      pre: {
        N: "Je peux pas, je t'en aurais donné un si c'était possible",
        M: "Je peux pas, je t'en aurais donné un si c'était possible",
        F: "Je peux pas, je t'en aurais donné une si c'était possible",
      },
      post: sPost,
    },
    '269': { addItem: false, pre: { N: "C'est pas ton jour de chance" }, post: sPost },
    '270': { addItem: false, pre: { N: "Non, c'est pas ton jour de chance" }, post: sPost },
    '271': {
      addItem: false,
      pre: { N: "Désolé, c'est pas ton jour de chance", M: "Désolé, c'est pas ton jour de chance", F: "Désolée, c'est pas ton jour de chance" },
      post: sPost,
    },
    '272': { addItem: false, pre: { N: "C'est bête, c'est pas ton jour de chance" }, post: sPost },
    '273': { addItem: false, pre: { N: "C'est ballot, c'est pas ton jour de chance" }, post: sPost },
    '274': { addItem: false, pre: { N: "Pas de bol, c'est pas ton jour de chance" }, post: sPost },
    '275': { addItem: false, pre: { N: "Dommage, c'est pas ton jour de chance" }, post: sPost },
    '276': { addItem: false, pre: { N: "Et non, c'est pas ton jour de chance" }, post: sPost },
    '277': { addItem: false, pre: { N: "Tu te trompes, c'est pas ton jour de chance" }, post: sPost },
    '278': { addItem: false, pre: { N: "J'en ai pas, c'est pas ton jour de chance" }, post: sPost },
    '279': { addItem: false, pre: { N: "Je peux pas, c'est pas ton jour de chance" }, post: sPost },
    '280': { addItem: false, pre: { N: "Ce n'est pas ton jour de chance" }, post: sPost },
    '281': { addItem: false, pre: { N: "Non, ce n'est pas ton jour de chance" }, post: sPost },
    '282': {
      addItem: false,
      pre: {
        N: "Désolé,, ce n'est pas ton jour de chance",
        M: "Désolé,, ce n'est pas ton jour de chance",
        F: "Désolée,, ce n'est pas ton jour de chance",
      },
      post: sPost,
    },
    '283': { addItem: false, pre: { N: "C'est bête, ce n'est pas ton jour de chance" }, post: sPost },
    '284': { addItem: false, pre: { N: "C'est ballot, ce n'est pas ton jour de chance" }, post: sPost },
    '285': { addItem: false, pre: { N: "Pas de bol, ce n'est pas ton jour de chance" }, post: sPost },
    '286': { addItem: false, pre: { N: "Dommage, ce n'est pas ton jour de chance" }, post: sPost },
    '287': { addItem: false, pre: { N: "Et non, ce n'est pas ton jour de chance" }, post: sPost },
    '288': { addItem: false, pre: { N: "Tu te trompes, ce n'est pas ton jour de chance" }, post: sPost },
    '289': { addItem: false, pre: { N: "J'en ai pas, ce n'est pas ton jour de chance" }, post: sPost },
    '290': { addItem: false, pre: { N: "Je peux pas, ce n'est pas ton jour de chance" }, post: sPost },

    '291': {
      addItem: false,
      pre: { N: 'Je voudrais bien en avoir un mais non', M: 'Je voudrais bien en avoir un mais non', F: 'Je voudrais bien en avoir une mais non' },
      post: sPost,
    },
    '292': {
      addItem: false,
      pre: {
        N: 'Non, je voudrais bien en avoir un mais non',
        M: 'Non, je voudrais bien en avoir un mais non',
        F: 'Non, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '293': {
      addItem: false,
      pre: {
        N: 'Désolé, je voudrais bien en avoir un mais non',
        M: 'Désolé, je voudrais bien en avoir un mais non',
        F: 'Désolée, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '294': {
      addItem: false,
      pre: {
        N: 'Pas de chance, je voudrais bien en avoir un mais non',
        M: 'Pas de chance, je voudrais bien en avoir un mais non',
        F: 'Pas de chance, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '295': {
      addItem: false,
      pre: {
        N: "C'est bête, je voudrais bien en avoir un mais non",
        M: "C'est bête, je voudrais bien en avoir un mais non",
        F: "C'est bête, je voudrais bien en avoir une mais non",
      },
      post: sPost,
    },
    '296': {
      addItem: false,
      pre: {
        N: "C'est ballot, je voudrais bien en avoir un mais non",
        M: "C'est ballot, je voudrais bien en avoir un mais non",
        F: "C'est ballot, je voudrais bien en avoir une mais non",
      },
      post: sPost,
    },
    '297': {
      addItem: false,
      pre: {
        N: 'Pas de bol, je voudrais bien en avoir un mais non',
        M: 'Pas de bol, je voudrais bien en avoir un mais non',
        F: 'Pas de bol, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '298': {
      addItem: false,
      pre: {
        N: 'Dommage, je voudrais bien en avoir un mais non',
        M: 'Dommage, je voudrais bien en avoir un mais non',
        F: 'Dommage, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '299': {
      addItem: false,
      pre: {
        N: 'Et non, je voudrais bien en avoir un mais non',
        M: 'Et non, je voudrais bien en avoir un mais non',
        F: 'Et non, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '300': {
      addItem: false,
      pre: {
        N: 'Tu te trompes, je voudrais bien en avoir un mais non',
        M: 'Tu te trompes, je voudrais bien en avoir un mais non',
        F: 'Tu te trompes, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },
    '301': {
      addItem: false,
      pre: {
        N: 'Je peux pas, je voudrais bien en avoir un mais non',
        M: 'Je peux pas, je voudrais bien en avoir un mais non',
        F: 'Je peux pas, je voudrais bien en avoir une mais non',
      },
      post: sPost,
    },

    '302': { addItem: false, pre: { N: 'Je voudrais bien en avoir mais non' }, post: sPost },
    '303': { addItem: false, pre: { N: 'Non, je voudrais bien en avoir mais non' }, post: sPost },
    '304': {
      addItem: false,
      pre: {
        N: 'Désolé, je voudrais bien en avoir mais non',
        M: 'Désolé, je voudrais bien en avoir mais non',
        F: 'Désolée, je voudrais bien en avoir mais non',
      },
      post: sPost,
    },
    '305': { addItem: false, pre: { N: 'Pas de chance, je voudrais bien en avoir mais non' }, post: sPost },
    '306': { addItem: false, pre: { N: "C'est bête, je voudrais bien en avoir mais non" }, post: sPost },
    '307': { addItem: false, pre: { N: "C'est ballot, je voudrais bien en avoir mais non" }, post: sPost },
    '308': { addItem: false, pre: { N: 'Pas de bol, je voudrais bien en avoir mais non' }, post: sPost },
    '309': { addItem: false, pre: { N: 'Dommage, je voudrais bien en avoir mais non' }, post: sPost },
    '310': { addItem: false, pre: { N: 'Et non, je voudrais bien en avoir mais non' }, post: sPost },
    '311': { addItem: false, pre: { N: 'Tu te trompes, je voudrais bien en avoir mais non' }, post: sPost },
    '312': { addItem: false, pre: { N: 'Je peux pas, je voudrais bien en avoir mais non' }, post: sPost },
    '313': {
      addItem: false,
      pre: { N: "J'aimerais bien en avoir un mais non", M: "J'aimerais bien en avoir un mais non", F: "J'aimerais bien en avoir une mais non" },
      post: sPost,
    },
    '314': {
      addItem: false,
      pre: {
        N: "Non, j'aimerais bien en avoir un mais non",
        M: "Non, j'aimerais bien en avoir un mais non",
        F: "Non, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '315': {
      addItem: false,
      pre: {
        N: "Désolé, j'aimerais bien en avoir un mais non",
        M: "Désolé, j'aimerais bien en avoir un mais non",
        F: "Désolée, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '316': {
      addItem: false,
      pre: {
        N: "Pas de chance, j'aimerais bien en avoir un mais non",
        M: "Pas de chance, j'aimerais bien en avoir un mais non",
        F: "Pas de chance, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '317': {
      addItem: false,
      pre: {
        N: "C'est bête, j'aimerais bien en avoir un mais non",
        M: "C'est bête, j'aimerais bien en avoir un mais non",
        F: "C'est bête, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '318': {
      addItem: false,
      pre: {
        N: "C'est ballot, j'aimerais bien en avoir un mais non",
        M: "C'est ballot, j'aimerais bien en avoir un mais non",
        F: "C'est ballot, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '319': {
      addItem: false,
      pre: {
        N: "Pas de bol, j'aimerais bien en avoir un mais non",
        M: "Pas de bol, j'aimerais bien en avoir un mais non",
        F: "Pas de bol, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '320': {
      addItem: false,
      pre: {
        N: "Dommage, j'aimerais bien en avoir un mais non",
        M: "Dommage, j'aimerais bien en avoir un mais non",
        F: "Dommage, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '321': {
      addItem: false,
      pre: {
        N: "Et non, j'aimerais bien en avoir un mais non",
        M: "Et non, j'aimerais bien en avoir un mais non",
        F: "Et non, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '322': {
      addItem: false,
      pre: {
        N: "Tu te trompes, j'aimerais bien en avoir un mais non",
        M: "Tu te trompes, j'aimerais bien en avoir un mais non",
        F: "Tu te trompes, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },
    '323': {
      addItem: false,
      pre: {
        N: "Je peux pas, j'aimerais bien en avoir un mais non",
        M: "Je peux pas, j'aimerais bien en avoir un mais non",
        F: "Je peux pas, j'aimerais bien en avoir une mais non",
      },
      post: sPost,
    },

    '324': { addItem: false, pre: { N: "J'aimerais bien en avoir mais non" }, post: sPost },
    '325': { addItem: false, pre: { N: "Non, j'aimerais bien en avoir mais non" }, post: sPost },
    '326': {
      addItem: false,
      pre: {
        N: "Désolé, j'aimerais bien en avoir mais non",
        M: "Désolé, j'aimerais bien en avoir mais non",
        F: "Désolée, j'aimerais bien en avoir mais non",
      },
      post: sPost,
    },
    '327': { addItem: false, pre: { N: "Pas de chance, j'aimerais bien en avoir mais non" }, post: sPost },
    '328': { addItem: false, pre: { N: "C'est bête, j'aimerais bien en avoir mais non" }, post: sPost },
    '329': { addItem: false, pre: { N: "C'est ballot, j'aimerais bien en avoir mais non" }, post: sPost },
    '330': { addItem: false, pre: { N: "Pas de bol, j'aimerais bien en avoir mais non" }, post: sPost },
    '331': { addItem: false, pre: { N: "Dommage, j'aimerais bien en avoir mais non" }, post: sPost },
    '332': { addItem: false, pre: { N: "Et non, j'aimerais bien en avoir mais non" }, post: sPost },
    '333': { addItem: false, pre: { N: "Tu te trompes, j'aimerais bien en avoir mais non" }, post: sPost },
    '334': { addItem: false, pre: { N: "Je peux pas, j'aimerais bien en avoir mais non" }, post: sPost },
    '335': { addItem: false, pre: { N: "J'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '336': { addItem: false, pre: { N: "Non, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '337': {
      addItem: false,
      pre: {
        N: "Désolé, j'aurais bien aimé en avoir un mais non",
        M: "Désolé, j'aurais bien aimé en avoir un mais non",
        F: "Désolée, j'aurais bien aimé en avoir un mais non",
      },
      post: sPost,
    },
    '338': { addItem: false, pre: { N: "Pas de chance, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '339': { addItem: false, pre: { N: "C'est bête, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '340': { addItem: false, pre: { N: "C'est ballot, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '341': { addItem: false, pre: { N: "Pas de bol, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '342': { addItem: false, pre: { N: "Dommage, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '343': { addItem: false, pre: { N: "Et non, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '344': { addItem: false, pre: { N: "Tu te trompes, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },
    '345': { addItem: false, pre: { N: "Je peux pas, j'aurais bien aimé en avoir un mais non", M: '', F: '' }, post: sPost },

    '346': { addItem: false, pre: { N: "J'aurais bien aimé en avoir mais non" }, post: sPost },
    '347': { addItem: false, pre: { N: "Non, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '348': {
      addItem: false,
      pre: {
        N: "Désolé, j'aurais bien aimé en avoir mais non",
        M: "Désolé, j'aurais bien aimé en avoir mais non",
        F: "Désolée, j'aurais bien aimé en avoir mais non",
      },
      post: sPost,
    },
    '349': { addItem: false, pre: { N: "Pas de chance, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '350': { addItem: false, pre: { N: "C'est bête, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '351': { addItem: false, pre: { N: "C'est ballot, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '352': { addItem: false, pre: { N: "Pas de bol, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '353': { addItem: false, pre: { N: "Dommage, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '354': { addItem: false, pre: { N: "Et non, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '355': { addItem: false, pre: { N: "Tu te trompes, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '356': { addItem: false, pre: { N: "Je peux pas, j'aurais bien aimé en avoir mais non" }, post: sPost },
    '357': { addItem: false, pre: { N: "Je peux pas parce que je n'en ai pas" }, post: sPost },
    '358': { addItem: false, pre: { N: "Non, je peux pas parce que je n'en ai pas" }, post: sPost },
    '359': {
      addItem: false,
      pre: {
        N: "Désolé, je peux pas parce que je n'en ai pas",
        M: "Désolé, je peux pas parce que je n'en ai pas",
        F: "Désolée, je peux pas parce que je n'en ai pas",
      },
      post: sPost,
    },
    '360': { addItem: false, pre: { N: "Pas de chance, je peux pas parce que je n'en ai pas" }, post: sPost },
    '361': { addItem: false, pre: { N: "C'est bête, je peux pas parce que je n'en ai pas" }, post: sPost },
    '362': { addItem: false, pre: { N: "C'est ballot, je peux pas parce que je n'en ai pas" }, post: sPost },
    '363': { addItem: false, pre: { N: "Pas de bol, je peux pas parce que je n'en ai pas" }, post: sPost },
    '364': { addItem: false, pre: { N: "Dommage, je peux pas parce que je n'en ai pas" }, post: sPost },
    '365': { addItem: false, pre: { N: "Et non, je peux pas parce que je n'en ai pas" }, post: sPost },
    '366': { addItem: false, pre: { N: "Tu te trompes, je peux pas parce que je n'en ai pas" }, post: sPost },
    '367': { addItem: false, pre: { N: "Je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '368': { addItem: false, pre: { N: "Non, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '369': {
      addItem: false,
      pre: {
        N: "Désolé, je ne peux pas parce que je n'en ai pas",
        M: "Désolé, je ne peux pas parce que je n'en ai pas",
        F: "Désolée, je ne peux pas parce que je n'en ai pas",
      },
      post: sPost,
    },
    '370': { addItem: false, pre: { N: "Pas de chance, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '371': { addItem: false, pre: { N: "C'est bête, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '372': { addItem: false, pre: { N: "C'est ballot, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '373': { addItem: false, pre: { N: "Pas de bol, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '374': { addItem: false, pre: { N: "Dommage, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '375': { addItem: false, pre: { N: "Et non, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '376': { addItem: false, pre: { N: "Tu te trompes, je ne peux pas parce que je n'en ai pas" }, post: sPost },
    '377': { addItem: false, pre: { N: "Je ne peux pas parce que j'en ai pas" }, post: sPost },
    '378': { addItem: false, pre: { N: "Non, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '379': {
      addItem: false,
      pre: {
        N: "Désolé, je ne peux pas parce que j'en ai pas",
        M: "Désolé, je ne peux pas parce que j'en ai pas",
        F: "Désolée, je ne peux pas parce que j'en ai pas",
      },
      post: sPost,
    },
    '380': { addItem: false, pre: { N: "Pas de chance, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '381': { addItem: false, pre: { N: "C'est bête, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '382': { addItem: false, pre: { N: "C'est ballot, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '383': { addItem: false, pre: { N: "Pas de bol, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '384': { addItem: false, pre: { N: "Dommage, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '385': { addItem: false, pre: { N: "Et non, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '386': { addItem: false, pre: { N: "Tu te trompes, je ne peux pas parce que j'en ai pas" }, post: sPost },
    '387': { addItem: false, pre: { N: "Je peux pas parce que j'en ai pas" }, post: sPost },
    '388': { addItem: false, pre: { N: "Non, je peux pas parce que j'en ai pas" }, post: sPost },
    '389': {
      addItem: false,
      pre: {
        N: "Désolé, je peux pas parce que j'en ai pas",
        M: "Désolé, je peux pas parce que j'en ai pas",
        F: "Désolée, je peux pas parce que j'en ai pas",
      },
      post: sPost,
    },
    '390': { addItem: false, pre: { N: "Pas de chance, je peux pas parce que j'en ai pas" }, post: sPost },
    '391': { addItem: false, pre: { N: "C'est bête, je peux pas parce que j'en ai pas" }, post: sPost },
    '392': { addItem: false, pre: { N: "C'est ballot, je peux pas parce que j'en ai pas" }, post: sPost },
    '393': { addItem: false, pre: { N: "Pas de bol, je peux pas parce que j'en ai pas" }, post: sPost },
    '394': { addItem: false, pre: { N: "Dommage, je peux pas parce que j'en ai pas" }, post: sPost },
    '395': { addItem: false, pre: { N: "Et non, je peux pas parce que j'en ai pas" }, post: sPost },
    '396': { addItem: false, pre: { N: "Tu te trompes, je peux pas parce que j'en ai pas" }, post: sPost },
    '397': { addItem: false, pre: { N: "Mais demande à quelqu'un d'autre" }, post: sPost },
    '398': { addItem: false, pre: { N: "Non, mais demande à quelqu'un d'autre" }, post: sPost },
    '399': {
      addItem: false,
      pre: {
        N: "Désolé, mais demande à quelqu'un d'autre",
        M: "Désolé, mais demande à quelqu'un d'autre",
        F: "Désolée, mais demande à quelqu'un d'autre",
      },
      post: sPost,
    },
    '400': { addItem: false, pre: { N: "Pas de chance, mais demande à quelqu'un d'autre" }, post: sPost },
    '401': { addItem: false, pre: { N: "C'est bête, mais demande à quelqu'un d'autre" }, post: sPost },
    '402': { addItem: false, pre: { N: "C'est ballot, mais demande à quelqu'un d'autre" }, post: sPost },
    '403': { addItem: false, pre: { N: "Pas de bol, mais demande à quelqu'un d'autre" }, post: sPost },
    '404': { addItem: false, pre: { N: "Dommage, mais demande à quelqu'un d'autre" }, post: sPost },
    '405': { addItem: false, pre: { N: "Et non, mais demande à quelqu'un d'autre" }, post: sPost },
    '406': { addItem: false, pre: { N: "Tu te trompes, mais demande à quelqu'un d'autre" }, post: sPost },
    '407': { addItem: false, pre: { N: "J'en ai pas, mais demande à quelqu'un d'autre" }, post: sPost },
    '408': { addItem: false, pre: { N: "Je peux pas, mais demande à quelqu'un d'autre" }, post: sPost },
    '409': { addItem: false, pre: { N: "Mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '410': { addItem: false, pre: { N: "Non, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '411': {
      addItem: false,
      pre: {
        N: "Désolé, mais tu peux demander à quelqu'un d'autre",
        M: "Désolé, mais tu peux demander à quelqu'un d'autre",
        F: "Désolée, mais tu peux demander à quelqu'un d'autre",
      },
      post: sPost,
    },
    '412': { addItem: false, pre: { N: "Pas de chance, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '413': { addItem: false, pre: { N: "C'est bête, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '414': { addItem: false, pre: { N: "C'est ballot, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '415': { addItem: false, pre: { N: "Pas de bol, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '416': { addItem: false, pre: { N: "Dommage, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '417': { addItem: false, pre: { N: "Et non, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '418': { addItem: false, pre: { N: "Tu te trompes, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '419': { addItem: false, pre: { N: "J'en ai pas, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '420': { addItem: false, pre: { N: "Je peux pas, mais tu peux demander à quelqu'un d'autre" }, post: sPost },
    '421': { addItem: false, pre: { N: "Mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '422': { addItem: false, pre: { N: "Non, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '423': {
      addItem: false,
      pre: {
        N: "Désolé, mais essaie de demander à quelqu'un d'autre",
        M: "Désolé, mais essaie de demander à quelqu'un d'autre",
        F: "Désolée, mais essaie de demander à quelqu'un d'autre",
      },
      post: sPost,
    },
    '424': { addItem: false, pre: { N: "Pas de chance, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '425': { addItem: false, pre: { N: "C'est bête, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '426': { addItem: false, pre: { N: "C'est ballot, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '427': { addItem: false, pre: { N: "Pas de bol, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '428': { addItem: false, pre: { N: "Dommage, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '429': { addItem: false, pre: { N: "Et non, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '430': { addItem: false, pre: { N: "Tu te trompes, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '431': { addItem: false, pre: { N: "J'en ai pas, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '432': { addItem: false, pre: { N: "Je peux pas, mais essaie de demander à quelqu'un d'autre" }, post: sPost },
    '433': { addItem: false, pre: { N: "Mais essaie avec quelqu'un d'autre" }, post: sPost },
    '434': { addItem: false, pre: { N: "Non, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '435': {
      addItem: false,
      pre: {
        N: "Désolé, mais essaie avec quelqu'un d'autre",
        M: "Désolé, mais essaie avec quelqu'un d'autre",
        F: "Désolée, mais essaie avec quelqu'un d'autre",
      },
      post: sPost,
    },
    '436': { addItem: false, pre: { N: "Pas de chance, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '437': { addItem: false, pre: { N: "C'est bête, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '438': { addItem: false, pre: { N: "C'est ballot, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '439': { addItem: false, pre: { N: "Pas de bol, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '440': { addItem: false, pre: { N: "Dommage, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '441': { addItem: false, pre: { N: "Et non, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '442': { addItem: false, pre: { N: "Tu te trompes, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '443': { addItem: false, pre: { N: "J'en ai pas, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '444': { addItem: false, pre: { N: "Je peux pas, mais essaie avec quelqu'un d'autre" }, post: sPost },
    '445': { addItem: false, pre: { N: 'Ça je peux pas' }, post: sPost },
    '446': { addItem: false, pre: { N: 'Non, ça je peux pas' }, post: sPost },
    '447': { addItem: false, pre: { N: 'Désolé, ça je peux pas', M: 'Désolé, ça je peux pas', F: 'Désolée, ça je peux pas' }, post: sPost },
    '448': { addItem: false, pre: { N: 'Pas de chance, ça je peux pas' }, post: sPost },
    '449': { addItem: false, pre: { N: "C'est bête, ça je peux pas" }, post: sPost },
    '450': { addItem: false, pre: { N: "C'est ballot, ça je peux pas" }, post: sPost },
    '451': { addItem: false, pre: { N: 'Pas de bol, ça je peux pas' }, post: sPost },
    '452': { addItem: false, pre: { N: 'Dommage, ça je peux pas' }, post: sPost },
    '453': { addItem: false, pre: { N: 'Et non, ça je peux pas' }, post: sPost },
    '454': { addItem: false, pre: { N: 'Tu te trompes, ça je peux pas' }, post: sPost },
    '455': { addItem: false, pre: { N: "Ça je peux pas, j'en ai pas" }, post: sPost },
  },
};

/**
 * This a map, where all of the keys are Request keys from the "frenchReq" object, and the values are all the naturally corrisponding positive and negative responses from the "frenchRes" object for that request.
 * This should be comprehensive, but should err on the side of accuracy. If a positive or negative response might sound odd to a native speaker, better not to include it.
 */
export const frenchGFReqResMap: GFReqResMap = {
  // Basic question form
  '1': { y: ['1', '2', '6', '8', '13', '14', '15', '22', '23', '24'], n: ['1', '2', '11', '12'] },

  // "Je veux" - I want (direct)
  '2': {
    y: ['13', '14', '15', '16', '17', '18', '19', '20', '21', '52', '53', '54', '55', '56'],
    n: ['2', '3', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'],
  },

  // "Je voudrais" - I would like (polite)
  '3': {
    y: ['22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '42', '43', '44', '45', '46'],
    n: ['2', '3', '25', '26', '27', '28', '29', '30', '31', '32'],
  },

  // "Est-ce que tu as" - Do you have
  '4': {
    y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95'],
    n: ['71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84'],
  },

  // "Par hasard, est-ce que tu as" - By chance, do you have
  '5': { y: ['9', '10', '11', '12', '16', '26', '36', '46', '86', '96', '105', '113', '121'], n: ['4', '5', '74', '75', '85', '86', '96', '97', '107', '108'] },

  // "Est-ce que t'as" - Do you have (casual)
  '6': {
    y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95'],
    n: ['71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84'],
  },

  // "Par hasard, est-ce que t'as" - By chance, do you have (casual)
  '7': { y: ['9', '10', '11', '12', '16', '26', '36', '46', '86', '96', '105', '113', '121'], n: ['4', '5', '74', '75', '85', '86', '96', '97', '107', '108'] },

  // "T'as" - You have (very casual)
  '8': {
    y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94'],
    n: ['71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83'],
  },

  // "Par hasard, t'as" - By chance, you have (very casual)
  '9': { y: ['9', '10', '11', '12', '16', '26', '36', '46', '86', '96', '105', '113'], n: ['4', '5', '74', '75', '85', '86', '96', '97', '107'] },

  // "Est-ce que tu aurais" - Would you have
  '10': {
    y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '102', '103', '104'],
    n: ['93', '94', '95', '96', '97', '98', '99', '100', '101', '102', '103'],
  },

  // "Par hasard, est-ce que tu aurais" - By chance, would you have
  '11': { y: ['9', '10', '11', '12', '16', '26', '36', '46', '105', '106', '107', '108'], n: ['4', '5', '96', '97', '107', '108', '169', '170', '171'] },

  // "Est-ce que t'aurais" - Would you have (casual)
  '12': { y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '102', '103'], n: ['93', '94', '95', '96', '97', '98', '99', '100', '101', '102'] },

  // "Par hasard, est-ce que t'aurais" - By chance, would you have (casual)
  '13': { y: ['9', '10', '11', '12', '16', '26', '36', '46', '105', '106', '107'], n: ['4', '5', '96', '97', '107', '108', '169', '170'] },

  // "T'aurais" - You would have (very casual)
  '14': { y: ['82', '83', '84', '85', '86', '87', '88', '89', '90', '102', '103'], n: ['93', '94', '95', '96', '97', '98', '99', '100', '101'] },

  // "Par hasard, t'aurais" - By chance, you would have (very casual)
  '15': { y: ['9', '10', '11', '12', '16', '26', '36', '105', '106'], n: ['4', '5', '96', '97', '107', '169', '170'] },

  // "J'aimerais bien avoir" - I would really like to have
  '16': { y: ['22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '42', '43', '44'], n: ['2', '3', '25', '26', '27', '28', '29', '30', '31'] },

  // "J'aimerais avoir" - I would like to have
  '17': { y: ['22', '23', '24', '25', '26', '27', '28', '29', '30', '42', '43'], n: ['2', '3', '25', '26', '27', '28', '29', '30'] },

  // "J'ai besoin d'" - I need
  '18': { y: ['13', '14', '15', '16', '17', '18', '19', '20', '21', '52', '53', '54'], n: ['2', '3', '13', '14', '15', '16', '17', '18', '19'] },

  // "J'aurais besoin d'" - I would need
  '19': { y: ['22', '23', '24', '25', '26', '27', '28', '29', '30', '42', '43'], n: ['25', '26', '27', '28', '29', '30', '31', '32'] },

  // "Est-ce que je peux avoir" - Can I have
  '20': {
    y: ['174', '175', '176', '177', '178', '179', '180', '181', '182', '183', '184'],
    n: ['115', '116', '117', '118', '119', '120', '121', '122', '123', '124'],
  },

  // "Est-ce que je pourrais avoir" - Could I have
  '21': { y: ['174', '175', '176', '177', '178', '179', '180', '181', '182', '183'], n: ['115', '116', '117', '118', '119', '120', '121', '122', '123'] },

  // "J'aimerais que tu me donnes" - I would like you to give me
  '22': {
    y: ['210', '211', '212', '213', '214', '215', '216', '217', '218', '219'],
    n: ['187', '188', '189', '190', '191', '192', '193', '194', '195', '196'],
  },

  // "Est-ce que tu peux me donner" - Can you give me
  '23': { y: ['210', '211', '212', '213', '214', '215', '216', '217', '218'], n: ['187', '188', '189', '190', '191', '192', '193', '194', '195'] },

  // "Par hasard, est-ce que tu peux me donner" - By chance, can you give me
  '24': { y: ['9', '10', '11', '12', '214', '215', '216', '217', '218', '219'], n: ['4', '5', '189', '190', '191', '192', '193', '194'] },

  // "Est-ce que tu pourrais me donner" - Could you give me
  '25': { y: ['210', '211', '212', '213', '214', '215', '216', '217', '218'], n: ['198', '199', '200', '201', '202', '203', '204', '205', '206'] },

  // "Par hasard, est-ce que tu pourrais me donner" - By chance, could you give me
  '26': { y: ['9', '10', '11', '12', '214', '215', '216', '217', '218'], n: ['4', '5', '200', '201', '202', '203', '204', '205'] },

  // "Est-ce que tu peux me passer" - Can you pass me
  '27': { y: ['210', '211', '212', '213', '214', '215', '216', '217'], n: ['187', '188', '189', '190', '191', '192', '193', '194'] },

  // "Par hasard, est-ce que tu peux me passer" - By chance, can you pass me
  '28': { y: ['9', '10', '11', '12', '214', '215', '216', '217'], n: ['4', '5', '189', '190', '191', '192', '193'] },

  // "Est-ce que tu pourrais me passer" - Could you pass me
  '29': { y: ['210', '211', '212', '213', '214', '215', '216'], n: ['198', '199', '200', '201', '202', '203', '204'] },

  // "Par hasard, est-ce que tu pourrais me passer" - By chance, could you pass me
  '30': { y: ['9', '10', '11', '12', '214', '215', '216'], n: ['4', '5', '200', '201', '202', '203'] },

  // Special constructions with "pour faire une paire"
  '31': { y: ['13', '14', '15', '16', '17', '18', '19', '20', '52', '53'], n: ['2', '3', '13', '14', '15', '16', '17', '18'] },
  '32': { y: ['22', '23', '24', '25', '26', '27', '28', '29', '42', '43'], n: ['25', '26', '27', '28', '29', '30', '31'] },
  '33': { y: ['13', '14', '15', '16', '17', '18', '19', '20', '52'], n: ['2', '3', '13', '14', '15', '16', '17'] },
  '34': { y: ['22', '23', '24', '25', '26', '27', '28', '29', '42'], n: ['25', '26', '27', '28', '29', '30'] },

  // "Si t'as" constructions - If you have
  '35': { y: ['200', '201', '202', '203', '204', '205', '206', '207', '208'], n: ['82', '83', '84', '85', '86', '87', '88', '89'] },
  '36': { y: ['200', '201', '202', '203', '204', '205', '206', '207'], n: ['82', '83', '84', '85', '86', '87', '88'] },
  '37': { y: ['72', '73', '74', '75', '76', '77', '78', '79', '80', '81'], n: ['71', '72', '73', '74', '75', '76', '77', '78'] },
  '38': { y: ['72', '73', '74', '75', '76', '77', '78', '79', '80'], n: ['71', '72', '73', '74', '75', '76', '77'] },

  // Direct questions "T'as ... oui/non?"
  '39': { y: ['1', '2', '6', '8', '14', '15'], n: ['1', '2', '11', '12'] },
  '40': { y: ['1', '2', '6', '8', '14', '15'], n: ['1', '2', '11', '12'] },
  '41': { y: ['1', '2', '6', '8', '14', '15'], n: ['1', '2', '11', '12'] },

  // More "Si t'as" variations
  '42': { y: ['92', '93', '94', '95', '96', '97', '98', '99', '100'], n: ['82', '83', '84', '85', '86', '87', '88'] },
  '43': { y: ['230', '231', '232', '233', '234', '235', '236', '237', '238'], n: ['187', '188', '189', '190', '191', '192', '193'] },
  '44': { y: ['230', '231', '232', '233', '234', '235', '236', '237'], n: ['198', '199', '200', '201', '202', '203', '204'] },

  // "Je pense que t'as" - I think you have
  '45': { y: ['1', '2', '3', '4', '5', '6', '8'], n: ['10', '11', '82', '83', '84'] },
  '46': { y: ['1', '2', '3', '4', '5', '6', '8'], n: ['10', '11', '82', '83', '84'] },

  // Negative questions "T'as pas"
  '47': { y: ['8', '14', '15', '16', '17', '18'], n: ['1', '2', '11', '12', '71', '72'] },
  '48': { y: ['8', '14', '15', '16', '17', '18'], n: ['1', '2', '11', '12', '93', '94'] },
  '49': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '71', '72'] },
  '50': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '71', '72'] },
  '51': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '93', '94'] },
  '52': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '93', '94'] },
  '53': { y: ['8', '14', '15', '16'], n: ['1', '2', '11', '71', '72'] },
  '54': { y: ['8', '14', '15', '16'], n: ['1', '2', '11', '93', '94'] },

  // More "Si t'as" variations
  '55': { y: ['230', '231', '232', '233', '234', '235', '236'], n: ['187', '188', '189', '190', '191', '192'] },
  '56': { y: ['220', '221', '222', '223', '224', '225', '226'], n: ['187', '188', '189', '190', '191', '192'] },
  '57': { y: ['72', '73', '74', '75', '76', '77', '78'], n: ['71', '72', '73', '74', '75', '76'] },
  '58': { y: ['200', '201', '202', '203', '204', '205'], n: ['82', '83', '84', '85', '86', '87'] },

  // "Il me faut" - I need
  '59': { y: ['13', '14', '15', '16', '17', '18', '19'], n: ['2', '3', '13', '14', '15', '16'] },
  '60': { y: ['22', '23', '24', '25', '26', '27', '28'], n: ['25', '26', '27', '28', '29', '30'] },
  '61': { y: ['13', '14', '15', '16', '17', '18'], n: ['2', '3', '13', '14', '15'] },

  // Formal "vous" forms
  '62': { y: ['1', '2', '6', '8', '13', '14'], n: ['1', '2', '11', '12'] },
  '63': { y: ['1', '2', '6', '8', '13', '14'], n: ['1', '2', '11', '12'] },
  '64': { y: ['1', '2', '6', '8', '13', '14'], n: ['1', '2', '11', '12'] },
  '65': { y: ['22', '23', '24', '25', '26', '27'], n: ['25', '26', '27', '28', '29'] },
  '66': { y: ['174', '175', '176', '177', '178'], n: ['115', '116', '117', '118', '119'] },
  '67': { y: ['174', '175', '176', '177', '178'], n: ['115', '116', '117', '118', '119'] },

  // More "Si t'as" and "Si vous avez"
  '68': { y: ['250', '251', '252', '253', '254'], n: ['187', '188', '189', '190', '191'] },
  '69': { y: ['200', '201', '202', '203', '204'], n: ['82', '83', '84', '85', '86'] },
  '70': { y: ['72', '73', '74', '75', '76'], n: ['71', '72', '73', '74', '75'] },
  '71': { y: ['92', '93', '94', '95', '96'], n: ['82', '83', '84', '85', '86'] },
  '72': { y: ['250', '251', '252', '253', '254'], n: ['187', '188', '189', '190', '191'] },

  // "Vous avez" questions
  '73': { y: ['1', '2', '6', '8', '13'], n: ['1', '2', '11', '12'] },
  '74': { y: ['1', '2', '6', '8', '13'], n: ['1', '2', '11', '12'] },
  '75': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '71', '72'] },
  '76': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '71', '72'] },
  '77': { y: ['8', '14', '15', '16', '17'], n: ['1', '2', '11', '93', '94'] },
};

/**
 * Every 5th level is a challenge level, and should be empty (as well as the Sandbox level)
 */
export const frenchGFLevels: GFLevels = {
  // Level 1: Basic question form
  '1': { '1': { y: ['1', '2'], n: ['1'] } },

  // Level 2: Direct requests - "Je veux" (I want)
  '2': { '2': { y: ['13', '14', '15'], n: ['2', '3'] } },

  // Level 3: Polite requests - "Je voudrais" (I would like)
  '3': { '3': { y: ['22', '42'], n: ['82', '104'] } },

  // Level 4: Basic present tense questions - reinforcing avoir
  '4': {
    '4': { y: ['92', '93', '94'], n: ['83', '84', '105', '106'] },
    '6': { y: ['92', '93', '94'], n: ['83', '84', '105', '106'] },
    '8': { y: ['92', '93', '94'], n: ['83', '84', '105', '106'] },
  },

  // Level 5: Challenge level - empty
  '5': {},

  // Level 6: Conditional forms - "tu aurais" (you would have)
  '6': {
    '10': { y: ['102', '103', '104'], n: ['93', '94', '95'] },
    '12': { y: ['102', '103'], n: ['93', '94', '95'] },
    '14': { y: ['102', '103'], n: ['93', '94'] },
  },

  // Level 7: Polite expressions with "aimerais" (would like to have)
  '7': {
    '16': { y: ['22', '23', '24'], n: ['25', '26', '27'] },
    '17': { y: ['22', '23', '24'], n: ['25', '26', '27'] },
  },

  // Level 8: Expressing needs - "besoin" (need)
  '8': {
    '18': { y: ['13', '14', '15'], n: ['13', '14', '15'] },
    '19': { y: ['22', '23', '24'], n: ['25', '26', '27'] },
  },

  // Level 9: Permission requests - "peux" (can)
  '9': {
    '20': { y: ['174', '175', '176'], n: ['115', '116', '117'] },
  },

  // Level 10: Challenge level - empty
  '10': {},

  // Level 11: Polite permission - "pourrais" (could)
  '11': {
    '21': { y: ['174', '175', '176'], n: ['115', '116', '117'] },
  },

  // Level 12: Complex giving requests
  '12': {
    '22': { y: ['210', '211', '212'], n: ['187', '188', '189'] },
    '23': { y: ['210', '211', '212'], n: ['187', '188', '189'] },
  },

  // Level 13: Conditional giving requests
  '13': {
    '25': { y: ['210', '211', '212'], n: ['198', '199', '200'] },
  },

  // Level 14: Passing requests - "passer" (to pass)
  '14': {
    '27': { y: ['210', '211', '212'], n: ['187', '188', '189'] },
    '29': { y: ['210', '211', '212'], n: ['198', '199', '200'] },
  },

  // Level 15: Challenge level - empty
  '15': {},

  // Level 16: Special constructions - "pour faire une paire" (to make a pair)
  '16': {
    '31': { y: ['13', '14', '15'], n: ['13', '14', '15'] },
    '33': { y: ['13', '14', '15'], n: ['13', '14', '15'] },
  },

  // Level 17: Hypothetical constructions - "Si t'as" (If you have)
  '17': {
    '35': { y: ['200', '201', '202'], n: ['82', '83', '84'] },
    '36': { y: ['200', '201', '202'], n: ['82', '83', '84'] },
  },

  // Level 18: Direct object pronouns - "le/la" constructions
  '18': {
    '37': { y: ['72', '73', '74'], n: ['71', '72', '73'] },
    '38': { y: ['72', '73', '74'], n: ['71', '72', '73'] },
  },

  // Level 19: Tag questions - "oui/non" constructions
  '19': {
    '39': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
    '40': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
    '41': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
  },

  // Level 20: Challenge level - empty
  '20': {},

  // Level 21: Complex "Si t'as" with object pronouns
  '21': {
    '43': { y: ['230', '231', '232'], n: ['187', '188', '189'] },
    '44': { y: ['230', '231', '232'], n: ['198', '199', '200'] },
  },

  // Level 22: Opinion expressions - "Je pense que" (I think that)
  '22': {
    '45': { y: ['1', '2', '3'], n: ['10', '11', '82'] },
    '46': { y: ['1', '2', '3'], n: ['10', '11', '82'] },
  },

  // Level 23: Negative questions - "T'as pas" (Don't you have)
  '23': {
    '47': { y: ['8', '14', '15'], n: ['1', '2', '11'] },
    '49': { y: ['8', '14', '15'], n: ['1', '2', '11'] },
  },

  // Level 24: Conditional negative questions
  '24': {
    '48': { y: ['8', '14', '15'], n: ['1', '2', '11'] },
    '51': { y: ['8', '14', '15'], n: ['1', '2', '11'] },
  },

  // Level 25: Challenge level - empty
  '25': {},

  // Level 26: Complex hypothetical with pronouns
  '26': {
    '55': { y: ['230', '231', '232'], n: ['187', '188', '189'] },
    '58': { y: ['200', '201', '202'], n: ['82', '83', '84'] },
  },

  // Level 27: "Il me faut" constructions (I need - formal)
  '27': {
    '59': { y: ['13', '14', '15'], n: ['2', '3', '13'] },
    '60': { y: ['22', '23', '24'], n: ['25', '26', '27'] },
  },

  // Level 28: Formal register - "vous" forms
  '28': {
    '62': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
    '63': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
  },

  // Level 29: Formal conditional - "vous auriez"
  '29': {
    '64': { y: ['1', '2', '6'], n: ['1', '2', '11'] },
    '66': { y: ['174', '175', '176'], n: ['115', '116', '117'] },
  },

  // Level 30: Challenge level - empty
  '30': {},
};
