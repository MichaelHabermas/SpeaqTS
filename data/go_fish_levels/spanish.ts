import { GFLevels, GFReqResMap, type IResponses, type Requests } from '@/ts/types/GoFish';
import { esQPost, esSPost, nullPost, qPost, sPost } from '../sentenceEnders';

/**
 * export const spanishReq: Requests
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
 */
export const spanishReq: Requests = {
  '1': { pre: { N: '' }, post: esQPost },
  '2': { pre: { N: '¿Tienes' }, post: qPost },
  '3': { pre: { N: '¿Tu tienes' }, post: qPost },
  '4': { pre: { N: 'Quiero ' }, post: esSPost },
  '5': { pre: { N: 'Yo quiero' }, post: esSPost },
  '6': { pre: { N: '¿Me das' }, post: esQPost },
  '7': { pre: { N: 'Dame' }, post: esSPost },
  '8': { pre: { N: '¿Me puedes dar' }, post: esQPost },
  '9': { pre: { N: '¿Puedes darme' }, post: esQPost },
  '10': { pre: { N: 'Necesito ' }, post: esSPost },
  '11': { pre: { N: 'Pásame ' }, post: esSPost },
  '12': { pre: { N: '¿Me pasas' }, post: esQPost },
  '13': {
    pre: { N: 'Si tienes' },
    post: {
      M: [', dámelo.', ', dámelo, por favor.', ',  por favor dámelo.'],
      N: [', dámelo.', ', dámelo, por favor.', ',  por favor dámelo.'], // used the masc as default
      F: [', dámela.', ', dámela, por favor.', ',  por favor dámela.'],
    },
  },
  '14': { pre: { N: 'Necesito' }, post: { N: ['para hacer un par.'] } },
  '15': { pre: { N: '¿Me puedes pasar' }, post: esQPost },
  '16': { pre: { N: '¿Puedes pasarme' }, post: esQPost },
  '17': { pre: { N: '¿Me pasas' }, post: esQPost },
  '18': { pre: { N: 'Me parece que tienes' }, post: sPost },
  '19': { pre: { N: '¿Será que tienes' }, post: qPost },
  '20': { pre: { N: '¿Tienes' }, post: { N: [', o no?'] } },
  '21': { pre: { N: '¿Podrias darme' }, post: esQPost },
  '22': { pre: { N: '¿Me podrias dar' }, post: esQPost },
  '23': { pre: { N: 'Quiero que me des' }, post: esSPost },
  '24': { pre: { N: '¿Puedo tomar' }, post: esSPost },
  '25': { pre: { N: 'Tomaré' }, post: esSPost },
  '26': { pre: { N: '¿Tienes' }, post: { N: [', cierto?'] } },
  '27': { pre: { N: 'Apuesto que tienes' }, post: sPost },
  '28': { pre: { N: 'Apuesto a que tienes' }, post: sPost },
  '29': { pre: { N: 'Apuesto que tienes' }, post: { N: [', ¿no?'] } },
  '30': { pre: { N: 'Apuesto a que tienes' }, post: { N: [', ¿no?'] } },
};

const unoPost = { M: ['uno.'], N: ['uno.'], F: ['una.'] };

export const spanishRes: IResponses = {
  y: {
    '1': { addItem: false, pre: { N: 'Sí' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'Vale' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Claro' }, post: nullPost },
    '4': { addItem: true, pre: { N: 'Sí, tengo' }, post: sPost },
    '5': { addItem: false, pre: { N: 'Sí, tengo' }, post: unoPost },
    '6': { addItem: false, pre: { N: 'Sí, sí tengo' }, post: sPost },
    '7': { addItem: false, pre: { N: 'Tengo' }, post: unoPost },
    '8': { addItem: true, pre: { N: 'Tengo' }, post: sPost },
    '9': { addItem: false, pre: { N: 'Sí que tengo' }, post: sPost },
    '10': { addItem: false, pre: { N: 'Sí que tengo' }, post: unoPost },
    '11': { addItem: true, pre: { N: 'Sí que tengo' }, post: sPost },
    '12': { addItem: true, pre: { N: 'Te puedo dar' }, post: sPost },
    '13': { addItem: false, pre: { N: 'Te puedo dar' }, post: unoPost },
    '14': { addItem: true, pre: { N: 'Puedo darte' }, post: sPost },
    '15': { addItem: false, pre: { N: 'Puedo darte' }, post: unoPost },
    '16': { addItem: true, pre: { N: 'Sí, te puedo dar' }, post: sPost },
    '17': { addItem: false, pre: { N: 'Sí, te puedo dar' }, post: unoPost },
    '18': { addItem: true, pre: { N: 'Sí, puedo darte' }, post: sPost },
    '19': { addItem: false, pre: { N: 'Sí, puedo darte' }, post: unoPost },
    '20': { addItem: false, pre: { N: 'Aquí está' }, post: sPost },
    '21': { addItem: false, pre: { N: 'Aquí tienes' }, post: sPost },
    '22': { addItem: false, pre: { N: 'Aquí tienes' }, post: unoPost },
    '23': { addItem: true, pre: { N: 'Aquí tienes' }, post: sPost },
    '24': { addItem: false, pre: { N: 'Vale, aquí está' }, post: sPost },
    '25': { addItem: false, pre: { N: 'Vale, aquí tienes' }, post: sPost },
    '26': { addItem: false, pre: { N: 'Vale, aquí tienes' }, post: unoPost },
    '27': { addItem: true, pre: { N: 'Vale, aquí tienes' }, post: sPost },
    '28': { addItem: false, pre: { N: 'Sí, aquí tienes' }, post: sPost },
    '29': { addItem: false, pre: { N: 'Sí, aquí tienes' }, post: unoPost },
    '30': { addItem: true, pre: { N: 'Sí, aquí tienes' }, post: sPost },
    '31': { addItem: false, pre: { N: 'Toma' }, post: sPost },
    '32': { addItem: false, pre: { N: 'Sí, toma' }, post: sPost },
    '33': { addItem: false, pre: { N: 'Vale, toma' }, post: sPost },
    '34': { addItem: false, pre: { N: 'Toma, aquí está' }, post: sPost },
    '35': { addItem: false, pre: { N: 'Toma, aquí tienes' }, post: sPost },
    '36': { addItem: false, pre: { N: 'Toma, aquí tienes' }, post: unoPost },
    '37': { addItem: true, pre: { N: 'Toma, aquí tienes' }, post: sPost },
    '38': { addItem: false, pre: { M: 'Tómalo', N: 'Tómalo', F: 'Tómala' }, post: sPost },
    '39': { addItem: false, pre: { M: 'Sí, tómalo', N: 'Sí, tómalo', F: 'Sí, tómala' }, post: sPost },
    '40': { addItem: false, pre: { M: 'Vale, tómalo', N: 'Vale, tómalo', F: 'Vale, tómala' }, post: sPost },
    '41': { addItem: false, pre: { M: 'Sí, toda tuyo', N: 'Sí, toda tuyo', F: 'Sí, toda tuya' }, post: sPost },
    '42': { addItem: false, pre: { M: 'Vale, toda tuyo', N: 'Vale, toda tuyo', F: 'Vale, toda tuya' }, post: sPost },
    '43': { addItem: false, pre: { N: '' }, post: sPost },
    '44': { addItem: false, pre: { N: '' }, post: sPost },
    '45': { addItem: false, pre: { N: '' }, post: sPost },
    '46': { addItem: false, pre: { N: '' }, post: sPost },
    '47': { addItem: false, pre: { N: '' }, post: sPost },
    '48': { addItem: false, pre: { N: '' }, post: sPost },
    '49': { addItem: false, pre: { N: '' }, post: sPost },
  },
  n: {
    '1': { addItem: false, pre: { N: 'No' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'Sorry' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Sorry, no' }, post: sPost },
  },
};

/** This a map of Request keys to all their valid Response keys */
export const spanishGFReqResMap: GFReqResMap = {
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
export const spanishGFLevels: GFLevels = {
  '1': { '1': { y: [''], n: [''] } },
  '2': { '2': { y: ['', ''], n: [''] } },
  '3': { '': { y: [''], n: [''] } },
  '4': { '': { y: [''], n: [''] } },
  '5': {},
};
