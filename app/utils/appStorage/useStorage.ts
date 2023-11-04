import { isEqual } from 'lodash';
import { useEffect } from 'react';

import { retrieveAppDataFromStorage } from './retrieveStateFromStorage';
import { saveAppDataToStorage } from './saveStateToStorage';
import { IAppData } from '../../contexts/appContext/appDataReducer';

interface IUseStorageProps {
    appData: IAppData;
    resetGame: () => void;
    setAppData: (newAppData: IAppData) => void;
}

/** Handles local storage logic */
export const useStorage = ({ appData, setAppData, resetGame }: IUseStorageProps): void => {

    const shouldUpdateAppData = (storedState: IAppData | null): boolean => !isEqual(appData, storedState);

    const updateAppData = (newAppData: IAppData | null): void => {
        if (newAppData && shouldUpdateAppData(newAppData)) {
            setAppData(newAppData);
        }
    };

    const loadAppData = (): void => {
        retrieveAppDataFromStorage()
            .then((storedState: IAppData | null) => updateAppData(storedState))
            .then(() => resetGame())
            .catch((e) => console.error('Error loading app data: ', e));
    };

    useEffect(() => {
        loadAppData();
    }, []);

    useEffect(() => {
        saveAppDataToStorage(appData);
    }, [appData]);
};
