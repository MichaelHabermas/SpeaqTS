import { GenderType } from '../enums/GenderType';

interface ISentencePartsGF {
  pre: {
    [GenderType.N]?: string;
    [GenderType.M]?: string;
    [GenderType.F]?: string;
  };
  post: {
    [GenderType.N]?: string[];
    [GenderType.M]?: string[];
    [GenderType.F]?: string[];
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

interface IDefaultResponses<T extends IResponses> extends IReqResponse<T> {
  // default: IReqResponse<T>,
}

export type GoFishReqResMap<T extends Requests, K extends IResponses> = Record<keyof T, IDefaultResponses<K>>;

/**
 * [Level #]: Request ID[]
 * fix string type
 */
export type GoFishLevels<T> = Record<
  string,
  Array<{
    /** Requests */
    req: Array<keyof T>;
    /** Default Responses */
    defRes: { y: string[]; n: string[] };
  }>
>;
