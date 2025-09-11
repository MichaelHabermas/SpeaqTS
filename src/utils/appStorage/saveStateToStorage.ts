import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from './LocalStorageKey';
import { IAppData } from '@/src/contexts/appContext/appDataReducer';
import { Logger } from '@/src/utils/logger';

export const saveAppDataToStorage = (state: IAppData): void => {
  try {
    const serializedState = JSON.stringify(state);
    AsyncStorage.setItem(LocalStorageKey.AppData, serializedState);
  } catch (error) {
    Logger.error('Error saving App Data to storage', error);
  }
};
