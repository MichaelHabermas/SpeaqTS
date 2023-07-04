import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from '../../../utils/appStorage/LocalStorageKey';
import { IAppData } from '../appDataReducer';

export const retrieveAppDataFromStorage = async (): Promise<IAppData | null> => {
    try {
        const serializedState = await AsyncStorage.getItem(LocalStorageKey.AppData);
        const returnVal: IAppData | null = serializedState !== null ? JSON.parse(serializedState) : null;
        
        if (returnVal) {
            console.log('AppData retrieved from storage');
        }
        return returnVal;
    } catch (error) {
        console.error('Error retrieving AppData from storage:', error);
        return null;
    }
};
