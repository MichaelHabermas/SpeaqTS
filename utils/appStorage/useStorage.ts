import { isEqual } from 'lodash';
import { useEffect, useState } from 'react';
import { retrieveAppDataFromStorage } from './retrieveStateFromStorage';
import { saveAppDataToStorage } from './saveStateToStorage';
import { IAppData } from '@/contexts/appContext/appDataReducer';
import { DLRUCache } from './LruCache';
import * as SQLite from 'expo-sqlite';
import { DB_NAME, openLocalDatabase } from './openLocalDatabase';
import { SQLError, SQLiteDatabase, SQLTransaction } from 'expo-sqlite';

// where do you go?
export const audioCache = new DLRUCache();
const audioDbTableName = 'audio';

interface IUseStorageProps {
    appData: IAppData;
    setAppData: (newAppData: IAppData) => void;
}

interface IUseStorage {
    addToLocalDb: (key: string, val: string) => void;
}

/**
 * Handles local storage logic
 */
export const useStorage = ({ appData, setAppData }: IUseStorageProps): void => {
    const [db, setDb] = useState<SQLiteDatabase | null>(null);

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

    // this is just in test form atm
    // const setCache = (): void => {
    //     console.log('setCache');

    //     if (!db) {
    //         console.warn('No database to set.');
    //         return;
    //     }

    //     db.transaction((tx) => {
    //         tx.executeSql(`SELECT COUNT(*) FROM ${audioDbTableName}`, []);
    //     });
    // };

    const addToLocalDb = (myDB: SQLite.SQLiteDatabase, key: string, val: string): void => {
        if (!myDB) {
            console.warn('No DB! (addToLocalDb)');
            return;
        } 

        const transaction = (tx: SQLTransaction): void => {
            tx.executeSql(
                `INSERT INTO ${audioDbTableName} (id, value) VALUES (?, ?);`,
                [key, val],
                (_, result): void => console.log('Row inserted successfully', result),
                (_, error): boolean => { console.error('Error inserting row:', error); return true; }
            );
        };

        myDB.transaction(transaction);
    };

    const getAudioFromLocalDb = async (key: string): Promise<string | null> => {
        console.log('a');
        if (!db) {
            console.warn('No DB! (getAudioFromLocalDb)');
            return null;
        }

        try {
            console.log('b');
            const result = await new Promise<string>((resolve, reject) => {

                console.log('c 1');
                db.transaction((tx) => {
                    console.log('c 2');
                    tx.executeSql(
                        'SELECT * FROM audio WHERE id = ?',
                        [key],
                        (_, { rows }) => console.log(rows),
                        (_, error): boolean => { reject(error); return true; }
                    );
                    console.log('c 3');
                });
            });

            console.log('c 5');
            if (result) {
                console.log('d');
                return result;
            } else {
                console.log('Audio retrieval failed');
            }
        } catch (error) {
            console.error('Error executing SQL query', error);
        }
        console.log('e');

        return null;
    };

    const getAllFromDb = (myDB: SQLite.SQLiteDatabase): void => {
        if (!myDB) {
            console.warn('No DB! (getAllFromDb)');
            return;
        }

        myDB.transaction((tx: SQLTransaction): void => {
            tx.executeSql(
                `SELECT * FROM ${audioDbTableName};`,
                [],
                (_, { rows }): void => {
                    console.log('Rows retrieved successfully', rows);
                    for (let i = 0; i < rows.length; i++) {
                        console.log('Row:', rows.item(i));
                    }
                },
                (_, error): boolean => {console.error('Error retrieving rows:', error); return true;}
            );});
    };

    const createAudioTable = (dBase: SQLiteDatabase): void => {
        const transaction = (tx: SQLTransaction): void => {
            tx.executeSql(`CREATE TABLE IF NOT EXISTS ${audioDbTableName} (id TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);`, []);
        };

        dBase.transaction(
            transaction,
            (error: SQLError): void => console.error('Error creating Audio Table:', error),
            (): void => console.log('Success creating Audio Table')
        );
    };

    const setDatabase = (dBase: SQLiteDatabase): void => {
        setDb(dBase);
        createAudioTable(dBase);
    };

    const openDb = (): void => {
        const myDb = SQLite.openDatabase(DB_NAME);
        setDatabase(myDb);
    };

    const specialDb = async (cb): Promise<void> => {
        const myDb = SQLite.openDatabase(DB_NAME);

        await new Promise((resolve, reject) => {
            cb(myDb);
            setTimeout(() => resolve('1'), 2000);
        });

        console.log('db: ', myDb);
        const name = myDb.closeSync();
        console.log('Closed db: ', name);
    };
    
    useEffect(() => {
        // const myDb = openLocalDatabase(DB_NAME);
        // setDatabase(myDb);
        // openDb();
        // specialDb((myDb) => addToLocalDb(myDb, 'test4', 'zxcvbnm'));
        specialDb((myDb) => getAllFromDb(myDb));
        loadAppData();

        // return () => {
        //     db?.closeSync();
        // };
    }, []);
    
    // useEffect(() => {
    //     console.log('1');
    //     if (db) {
    //         console.log('2');
    //         // getAllFromDb();
    //         // getAudioFromLocalDb('test1');
    //         // specialDb(() => addToLocalDb('test2', 'asdfgh'));
    //         // addToLocalDb('test2', 'asdfgh');
    //     } else {
    //         console.log('db closed.');
    //     }
    // }, [db]);

    useEffect(() => {
        saveAppDataToStorage(appData);
    }, [appData]);
    
    // return { addToLocalDb };
};
