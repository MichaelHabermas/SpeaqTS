import { GFLevels, GFReqResMap, IResponses, Requests } from '@/ts/types/GoFish';
import { frQPost, frSPost, frQPPost, nullPost, sPost, frSPPost, frAllQP, frAllQPost } from '../sentenceEnders';

/**
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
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
    pre: { N: 'Si vous avez {0}, je veux bien vous {le/la} prendre.' },
    post: {
      M: [', je le veux bien.'],
      N: [', je le veux bien.'],
      F: [', je la veux bien.'],
    },
  },
  '73': { pre: { N: 'Vous avez' }, post: { M: [], N: [' oui ?'], F: [] } },
  '74': { pre: { N: 'Vous avez' }, post: { M: [], N: [' vous, non ?'], F: [] } },
  '75': { pre: { N: "Vous n'avez pas" }, post: frQPost },
  '76': { pre: { N: "Vous n'avez pas" }, post: { M: [], N: [' si ?'], F: [] } },
  '77': { pre: { N: "Vous n'auriez pas" }, post: { M: [], N: [' si ?'], F: [] } },
};

export const frenchRes: IResponses = {
  y: {
    '1': { addItem: false, pre: { N: 'Yes' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'OK' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Sure' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Of course' }, post: { N: ['!'] } },
  },
  n: {
    '1': { addItem: false, pre: { N: 'No' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'Sorry' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Sorry, no' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Take a card' }, post: sPost },
  },
};

/** This a map of Request keys to all their valid Response keys */
export const frenchGFReqResMap: GFReqResMap = {
  '1': { y: [], n: [] },
  '2': { y: [], n: [] },
  '3': { y: [], n: [] },
  '4': { y: [], n: [] },
  '5': { y: [], n: [] },
  '6': { y: [], n: [] },
  '7': { y: [], n: [] },
  '8': { y: [], n: [] },
  '9': { y: [], n: [] },
  '10': { y: [], n: [] },
  '11': { y: [], n: [] },
  '12': { y: [], n: [] },
  '13': { y: [], n: [] },
  '14': { y: [], n: [] },
  '15': { y: [], n: [] },
  '16': { y: [], n: [] },
  '17': { y: [], n: [] },
  '18': { y: [], n: [] },
  '19': { y: [], n: [] },
  '20': { y: [], n: [] },
};

/**
 * Every 5th level is a challenge level, and should be empty (as well as the Sandbox level)
 */
export const frenchGFLevels: GFLevels = {
  '1': { '1': { y: [''], n: [''] } },
  '2': { '2': { y: ['', ''], n: [''] } },
  '3': { '': { y: [''], n: [''] } },
  '4': { '': { y: [''], n: [''] } },
  '5': {},
};
