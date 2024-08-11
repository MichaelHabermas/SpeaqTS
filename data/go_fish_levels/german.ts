import { GFLevels, GFReqResMap, IResponses, Requests } from '@/ts/types/GoFish';
import { deSPost, enSPost, enQPost, deQPost, qPost, sPost, exPost, nullPost } from '../sentenceEnders';

/**
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
 */
export const germanReq: Requests = {
  '1': { pre: { N: '' }, post: qPost },
  '2': { pre: { N: 'Ich will' }, post: sPost },
  '3': { pre: { N: 'Hast du' }, post: qPost },
  '4': { pre: { N: 'Ich möchte' }, post: sPost },
  '5': { pre: { N: 'Gibst du mir' }, post: qPost },
  '6': { pre: { N: 'Gib mir' }, post: exPost },
  '7': { pre: { N: 'Kannst du mir' }, post: { M: [], N: [' geben?'], F: [] } },
  '8': { pre: { N: 'Könntest du mir' }, post: { M: [], N: [' geben?'], F: [] } },
  '9': { pre: { N: 'Ich brauche' }, post: sPost },
  '10': { pre: { N: 'Ich bräuchte' }, post: sPost },
  '11': { pre: { N: 'Kann ich' }, post: { M: [], N: [' haben?'], F: [] } },
  '12': { pre: { N: 'Könnte ich' }, post: { M: [], N: [' haben?'], F: [] } },
  '13': { pre: { N: 'Gibst du mir' }, post: { M: [], N: [' falls du eine hast?'], F: [] } },
  '14': { pre: { N: 'Kann ich' }, post: { M: [], N: [' bekommen?'], F: [] } },
  '15': { pre: { N: 'Kann ich' }, post: { M: [], N: [' bekommen falls du eine hast?'], F: [] } },
  '16': { pre: { N: 'Lass mich' }, post: { M: [], N: [' haben!'], F: [] } },
  '17': { pre: { N: 'Lass mich bitte' }, post: { M: [], N: [' haben!'], F: [] } },
  '18': { pre: { N: 'Ich hätte gerne' }, post: sPost },
  '19': { pre: { N: 'Ich brauche noch' }, post: { M: [], N: [', hast du eine?'], F: [] } },
  '20': { pre: { N: 'Ich bräuchte noch' }, post: { M: [], N: [', hast du eine?'], F: [] } },
  '21': { pre: { N: 'Ich weiß, du hast' }, post: { M: [], N: [', gib sie mir!'], F: [] } },
  '22': { pre: { N: 'Ich könnte noch' }, post: { M: [], N: [' gebrauchen.'], F: [] } },
  '23': { pre: { N: '' }, post: { M: [], N: [' könnte ich gut gebrauchen.'], F: [] } },
  '24': { pre: { N: 'Hast du mir vielleicht' }, post: qPost },
  '25': { pre: { N: 'Würdest du mir' }, post: { M: [], N: [' geben?'], F: [] } },
  '26': { pre: { N: 'Lässt du mich bitte' }, post: { M: [], N: [' haben?'], F: [] } },
  '27': { pre: { N: 'Für ein Paar würde ich noch' }, post: { M: [], N: [' brauchen.'], F: [] } },
};

export const germanRes: IResponses = {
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
export const germanGFReqResMap: GFReqResMap = {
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
export const germanGFLevels: GFLevels = {
  '1': { '1': { y: [''], n: [''] } },
  '2': { '2': { y: ['', ''], n: [''] } },
  '3': { '': { y: [''], n: [''] } },
  '4': { '': { y: [''], n: [''] } },
  '5': {},
};
