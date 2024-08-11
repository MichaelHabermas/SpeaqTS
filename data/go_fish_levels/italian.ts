import { GenderType } from '@/ts/enums/GenderType';
import { GFLevels, GFReqResMap, IResponses, Requests } from '@/ts/types/GoFish';
import { itQComboPost, itPcPost, itQPost, itSPost, nullPost, qPost, sPost, itQCombo } from '../sentenceEnders';

/**
 * export const italianReq: Requests
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
 */
export const italianReq: Requests = {
  '1': { pre: { N: '' }, post: itQPost },
  '2': { pre: { N: 'Mi dai' }, post: itQPost },
  '3': { pre: { N: 'Voglio' }, post: itSPost },
  '4': { pre: { N: 'Hai' }, post: itPcPost },
  '5': { pre: { N: 'Per caso, hai' }, post: qPost },
  '6': { pre: { N: 'Vorrei' }, post: itSPost },
  '7': { pre: { N: 'Avresti' }, post: itQPost },
  '8': { pre: { N: 'Dammi' }, post: itSPost },
  '9': { pre: { N: 'Passami' }, post: itSPost },
  '10': { pre: { N: 'Mi passi' }, post: itQPost },
  '11': { pre: { N: 'Mi passeresti' }, post: itQPost },
  '12': { pre: { N: 'Mi daresti' }, post: itQPost },
  '13': { pre: { N: "Ce l'hai" }, post: itPcPost },
  '14': { pre: { N: "Per caso ce l'hai" }, post: qPost },
  '15': { pre: { N: 'Mi puoi dare' }, post: itQPost },
  '16': { pre: { N: 'Puoi darmi' }, post: itQPost },
  '17': { pre: { N: 'Non hai' }, post: itPcPost },
  '18': { pre: { N: 'Per caso non hai' }, post: qPost },
  '19': { pre: { N: "Non ce l'hai" }, post: itPcPost },
  '20': { pre: { N: "Per caso non ce l'hai" }, post: qPost },
  '21': { pre: { N: 'Non avresti' }, post: itQComboPost },
  '22': { pre: { N: 'Per caso non avresti' }, post: qPost },
  '23': { pre: { N: 'Mi puoi passare' }, post: itQPost },
  '24': { pre: { N: 'Puoi passarmi' }, post: itQPost },
  '25': { pre: { N: 'Mi potresti passare' }, post: itQPost },
  '26': { pre: { N: 'Potresti passarmi' }, post: itQPost },
  '27': { pre: { N: 'Mi potresti dare' }, post: itQPost },
  '28': { pre: { N: 'Potresti darmi' }, post: itQPost },
  '29': { pre: { N: 'Non è che hai' }, post: itPcPost },
  '30': { pre: { N: 'Penso che tu abbia' }, post: itQPost },
  '31': { pre: { N: 'Credo che tu abbia' }, post: itQPost },
  '32': { pre: { N: 'Ho bisogno di' }, post: itQPost },
  '33': { pre: { N: 'Avrei bisogno di' }, post: itQPost },
  '34': {
    pre: { N: 'Se hai ' },
    post: {
      [GenderType.N]: [', dammelo.', ', dammelo per favore.', ', dammelo per piacere.'],
      [GenderType.M]: [', dammelo.', ', dammelo per favore.', ', dammelo per piacere.'],
      [GenderType.F]: [', dammela.', ', dammelo per favore.', ', dammelo per piacere.'],
    },
  },
  '35': { pre: { N: 'Posso avere' }, post: itQComboPost },
  '36': { pre: { N: 'Mi piacerebbe' }, post: itQPost },
  '37': {
    pre: { N: 'Credo che tu abbia' },
    post: { [GenderType.N]: [', giusto?'], [GenderType.M]: [', giusto?'], [GenderType.F]: [', giusto?'] },
  },
  '38': {
    pre: { N: 'Credo che tu abbia' },
    post: { [GenderType.N]: [', mi sbaglio?'], [GenderType.M]: [', mi sbaglio?'], [GenderType.F]: [', mi sbaglio?'] },
  },
  '39': { pre: { N: 'Mi sarebbe utile' }, post: itSPost },
  '40': { pre: { N: 'Scommetto che hai' }, post: itSPost },
  '41': { pre: { N: 'Vorrei che tu mi dessi' }, post: itSPost },
  '42': { pre: { N: 'Mi porgeresti' }, post: itQPost },
};

export const italianRes: IResponses = {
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
export const italianGFReqResMap: GFReqResMap = {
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
export const italianGFLevels: GFLevels = {
  '1': { '1': { y: [''], n: [''] } },
  '2': { '2': { y: ['', ''], n: [''] } },
  '3': { '': { y: [''], n: [''] } },
  '4': { '': { y: [''], n: [''] } },
  '5': {},
};
