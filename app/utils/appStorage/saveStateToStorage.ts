import AsyncStorage from '@react-native-async-storage/async-storage';

import { LocalStorageKey } from './LocalStorageKey';
import { IAppData } from '../../contexts/appContext/appDataReducer';

export const saveAppDataToStorage = (state: IAppData): void => {
    try {
        const serializedState = JSON.stringify(state);
        AsyncStorage.setItem(LocalStorageKey.AppData, serializedState).then(() => {
            console.log('AppData saved to storage');
            // console.log('AppData saved to storage', state.gameSettings.currentLevelNumber, JSON.stringify(state.levelOptions, null, 2));
        });
    } catch (error) {
        console.error('Error saving App Data to storage:', error);
    }
};
