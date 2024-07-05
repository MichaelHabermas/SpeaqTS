import { createContext, ReactElement, useContext } from 'react';
import { useAppContext } from '../appContext/AppContextProvider';
import { useRouter } from 'expo-router';
import { IGoFishContext } from './IGoFishContext';

const GoFishContext = createContext<IGoFishContext>({} as IGoFishContext);

const useProvideGoFish = (): IGoFishContext => {
  const router = useRouter();

  const { userProfile, gameSettings, updateLevel, levelOptions } = useAppContext();

  const { currentDeckName, currentLevel } = gameSettings;
  const { languageToLearn } = userProfile;

  if (!currentDeckName || !currentLevel || !languageToLearn) {
    throw new Error('Game improperly set up: Go Fish Context');
  }

  return {};
};

export function useGoFishContext(): IGoFishContext {
  return useContext(GoFishContext);
}

export function ProvideGoFishContext({ children }): ReactElement {
  const contextValue: IGoFishContext = useProvideGoFish();
  return <GoFishContext.Provider value={contextValue}>{children}</GoFishContext.Provider>;
}
