import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from '../../../utils/appStorage/LocalStorageKey';
import { IAppData } from '../appDataReducer';

export const saveAppDataToStorage = async (state: IAppData): Promise<void> => {
    try {
        const serializedState = JSON.stringify(state);
        await AsyncStorage.setItem(LocalStorageKey.AppData, serializedState).then(() => console.log('AppData saved to storage'));
    } catch (error) {
        console.error('Error saving App Data to storage:', error);
    }
};
