import { Language } from '@/ts/enums/Language';
import { englishGFLevels, englishGFReqResMap, englishReq, englishRes } from './english';
import { LanguageLearningOptionsType } from '@/utils/constants';
import { GoFishLevels, GoFishReqResMap, IResponses, Requests } from '@/ts/types/GoFish';

export type GFReqResMap = GoFishReqResMap<Requests, IResponses>;

export interface IGoFishLevelMap {
  levels: GoFishLevels<GFReqResMap>;
  requests: Requests;
  responses: IResponses;
  req_res_map: GFReqResMap;
}

export type GoFishLanguageLevels = Record<LanguageLearningOptionsType, IGoFishLevelMap>;

export const go_fish_levels: GoFishLanguageLevels = {
  [Language.English]: {
    levels: englishGFLevels,
    requests: englishReq,
    responses: englishRes,
    req_res_map: englishGFReqResMap,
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
