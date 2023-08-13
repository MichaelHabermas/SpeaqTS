import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from '../../../utils/appStorage/LocalStorageKey';
import { IAppData } from '../appDataReducer';

export const retrieveAppDataFromStorage = async (): Promise<IAppData | null> => {
    try {
        const serializedState: string | null = await AsyncStorage.getItem(LocalStorageKey.AppData);
        
        return serializedState !== null ? JSON.parse(serializedState) : null;
    } catch (error) {
        console.error('Error retrieving AppData from storage:', error);
        return null;
    }
};
