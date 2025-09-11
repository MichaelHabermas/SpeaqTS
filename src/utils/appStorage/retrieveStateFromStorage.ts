import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from './LocalStorageKey';
import { IAppData } from '@/src/contexts/appContext/appDataReducer';
import { Logger } from '@/src/utils/logger';

export const retrieveAppDataFromStorage = async (): Promise<IAppData | null> => {
  try {
    const serializedState: string | null = await AsyncStorage.getItem(LocalStorageKey.AppData);

    return serializedState !== null ? JSON.parse(serializedState) : null;
  } catch (error) {
    Logger.error('Error retrieving AppData from storage', error);
    return null;
  }
};
