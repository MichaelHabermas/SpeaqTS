import { Language } from '@/ts/enums/Language';
import { EnglishGFLevels, englishGFLevels, englishGFReqResMap, englishReq, englishRes } from './english';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { GFLevelParts, GFLevels, GFReqResMap, GoFishLevels, GoFishReqResMap, IResponses, Requests } from '@/ts/types/GoFish';

export interface IGoFishLevelMap {
  levels: GFLevels<Requests, IResponses>;
  requests: Requests;
  responses: IResponses;
  req_res_map: GFReqResMap<Requests, IResponses>;
}

export type GoFishLanguageLevels = Record<LanguageLearningOptionsType, IGoFishLevelMap>;

export const go_fish_levels: GoFishLanguageLevels = {
  [Language.English]: {
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
    levels: englishGFLevels,
  },
  [Language.Spanish]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
  },
  [Language.French]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
  },
  [Language.German]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
  },
  [Language.Russian]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
  },
  [Language.Italian]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
  },
};
