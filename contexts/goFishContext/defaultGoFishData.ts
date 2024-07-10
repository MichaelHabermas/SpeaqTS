import { IGoFishData } from './goFishReducer';

export enum GoFishActionType {
  SetGoFish = 'SET_GO_FISH',
}

interface ISetGoFish {
  type: GoFishActionType.SetGoFish;
  payload: IGoFishData;
}

export type GoFishAction = ISetGoFish;
