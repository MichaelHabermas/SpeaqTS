import { GoFishAction, GoFishActionType } from './defaultGoFishData';

export interface IGoFishData {
  /** Gender, user lang, learning lang */
  players;
}

export const defaultGoFishData: IGoFishData = {
  players: [],
};

export const goFishReducer = (state: IGoFishData, action: GoFishAction): IGoFishData => {
  switch (action.type) {
    case GoFishActionType.SetGoFish: {
      return { ...state, ...defaultGoFishData };
    }
    default: {
      return state;
    }
  }
};
