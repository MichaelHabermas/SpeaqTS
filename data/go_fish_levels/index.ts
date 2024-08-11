import { frenchGFLevels, frenchGFReqResMap, frenchReq, frenchRes } from '@/data/go_fish_levels/french';
import { germanGFLevels, germanGFReqResMap, germanReq, germanRes } from '@/data/go_fish_levels/german';
import { italianGFLevels, italianGFReqResMap, italianReq, italianRes } from '@/data/go_fish_levels/italian';
import { russianGFLevels, russianGFReqResMap, russianReq, russianRes } from '@/data/go_fish_levels/russian';
import { spanishGFLevels, spanishGFReqResMap, spanishReq, spanishRes } from '@/data/go_fish_levels/spanish';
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
    levels: spanishGFLevels,
    requests: spanishReq,
    responses: spanishRes,
    req_res_map: spanishGFReqResMap,
  },
  [Language.French]: {
    levels: frenchGFLevels,
    requests: frenchReq,
    responses: frenchRes,
    req_res_map: frenchGFReqResMap,
  },
  [Language.German]: {
    levels: germanGFLevels,
    requests: germanReq,
    responses: germanRes,
    req_res_map: germanGFReqResMap,
  },
  [Language.Russian]: {
    levels: russianGFLevels,
    requests: russianReq,
    responses: russianRes,
    req_res_map: russianGFReqResMap,
  },
  [Language.Italian]: {
    levels: italianGFLevels,
    requests: italianReq,
    responses: italianRes,
    req_res_map: italianGFReqResMap,
  },
};
