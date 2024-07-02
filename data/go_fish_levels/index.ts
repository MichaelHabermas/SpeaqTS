import { Language } from '@/ts/enums/Language';
import { englishGFLevels, englishGFReqResMap, englishReq, englishRes } from './english';
import { GoFishLanguageLevels } from '@/ts/types/GoFish';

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
