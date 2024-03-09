import { isEqual } from 'lodash';
import { useEffect } from 'react';
import { retrieveAppDataFromStorage } from './retrieveStateFromStorage';
import { saveAppDataToStorage } from './saveStateToStorage';
import { IAppData } from '@/contexts/appContext/appDataReducer';
import { localDb } from './localSql';

interface IUseStorageProps {
    appData: IAppData;
    setAppData: (newAppData: IAppData) => void;
}

/**
 * Handles local storage logic
 */
export const useStorage = ({ appData, setAppData }: IUseStorageProps): void => {

    const shouldUpdateAppData = (storedState: IAppData | null): boolean => !isEqual(appData, storedState);

    const updateAppData = (newAppData: IAppData | null): void => {
        if (newAppData && shouldUpdateAppData(newAppData)) {
            setAppData(newAppData);
        }
    };

    const loadAppData = (): void => {
        retrieveAppDataFromStorage()
            .then((storedState: IAppData | null) => updateAppData(storedState))
            .catch((e) => console.error('Error loading app data: ', e));
    };
    
    useEffect(() => {
        // localDb.createAudioTable();
        loadAppData();

        return () => {
            console.log('Closing localDb');
            localDb.close();
        };
    }, []);

    useEffect(() => {
        saveAppDataToStorage(appData);
    }, [appData]);
};
