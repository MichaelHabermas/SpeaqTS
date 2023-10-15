import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from '../../../utils/appStorage/LocalStorageKey';
import { IAppData } from '../appDataReducer';

export const saveAppDataToStorage = (state: IAppData): void => {
    try {
        const serializedState = JSON.stringify(state);
        AsyncStorage.setItem(LocalStorageKey.AppData, serializedState).then(() => console.log('AppData saved to storage'));
    } catch (error) {
        console.error('Error saving App Data to storage:', error);
    }
};
