import { LanguageLearningOptionsType } from '@/utils/constants';
import { GenderType } from '../enums/GenderType';

interface ISentencePartsGF {
  pre: {
    readonly [GenderType.N]: string;
    readonly [GenderType.M]?: string;
    readonly [GenderType.F]?: string;
  };
  post: {
    readonly [GenderType.N]: readonly string[];
    readonly [GenderType.M]?: readonly string[];
    readonly [GenderType.F]?: readonly string[];
  };
}

// if F and/or N is undefined, default to M.
interface IResponse extends ISentencePartsGF {
  addItem: boolean;
}

type Responses = Record<string, IResponse>;

export interface IResponses {
  y: Responses;
  n: Responses;
}

interface IRequest extends ISentencePartsGF {}
export type Requests = Record<string, IRequest>;

interface IReqResponse<T extends IResponses> {
  y: Array<keyof T['y']>;
  n: Array<keyof T['n']>;
}

interface IPotentialResponses<T extends IResponses> extends IReqResponse<T> {}

type GoFishReqResMap<T extends Requests, K extends IResponses> = Record<keyof T, IPotentialResponses<K>>;

export type GFReqResMap = GoFishReqResMap<Requests, IResponses>;

export interface IGoFishLevelMap {
  levels: GFLevels;
  requests: Requests;
  responses: IResponses;
  req_res_map: GFReqResMap;
}

export type GoFishLanguageLevels = Record<LanguageLearningOptionsType, IGoFishLevelMap>;

export type ResLevel = { y: string[]; n: string[] };
export type RecResLevel = Record<string, ResLevel>;

/** { [level #]: { [Request #]: { y: (+ Response keys)[]; n: (- Response keys)[] } } } */
// export type GFLevels = Record<string, RecResLevel>;
export type GFLevels = { [level: string]: RecResLevel };
