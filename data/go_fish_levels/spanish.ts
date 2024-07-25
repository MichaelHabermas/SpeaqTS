import { GFLevels, GFReqResMap, type IResponses, type Requests } from '@/ts/types/GoFish';
import { enQP, enQPost, enSP, enSPost, nullPost, qPost, sPost } from '../sentenceEnders';

/**
 * export const spanishReq: Requests
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
 */
export const spanishReq: Requests = {
  '1': { pre: { N: '' }, post: enQPost },
  '2': { pre: { N: 'I want' }, post: enSPost },
};

export const spanishRes: IResponses = {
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
