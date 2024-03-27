import { openDatabase, SQLiteDatabase, SQLTransaction } from 'expo-sqlite';

const DB_NAME = 'localSpeaqDb.db';
const AUDIO_DB_TABLE_NAME = 'audio';

/**
 * LESSONS:
 * 1. Haven't needed to close the database. Do it on close of app somehow?
 * 2. Adding must be done in a promise as it is, with the REPLACE option, or DB locks up
 * 3. Seems safe to remove as many times as you like, if it exists or not
 * 4. Don't blame the magic malevolence in the machine
 */

export interface IDbEntry {
    key: string;
    value: string;
}

const openLocalDatabase = (): SQLiteDatabase => openDatabase(DB_NAME);

const db = openLocalDatabase();

const close = (): void => db.closeSync();

const createAudioTable = async (): Promise<number | null> => {
    try {
        const result = await new Promise<number>((resolve, reject) => {
            db.transaction(
                (tx: SQLTransaction): void => {
                    // TODO: test UNIQUE
                    tx.executeSql(
                        `CREATE TABLE IF NOT EXISTS ${AUDIO_DB_TABLE_NAME} (key TEXT UNIQUE PRIMARY KEY NOT NULL, value TEXT NOT NULL);`,
                        [],
                        // (_, res): void => console.log('Success creating Audio Table.'),
                        (_, { rows }) => resolve(rows._array.length),
                        (_, error): boolean => {
                            // console.error('Error creating Audio Table:', error);
                            reject(error);
                            return false;
                        },
                    );
                },
                (error) => {
                    console.log('createAudioTable error 2', error);
                },
                // () => { console.log('createAudioTable success 2'); }
            );
        });

        return result ?? null;
    } catch (error) {
        console.error('Error executing SQL query', error);
    }
    return null;
};

const addEntry = async ({ key, value }: IDbEntry): Promise<boolean> => {
    try {
        return await new Promise<boolean>((resolve, reject) => {
            db.transaction(
                (tx: SQLTransaction): void => {
                    // TODO: do we want to REPLACE? or just prevent?
                    tx.executeSql(
                        `INSERT OR REPLACE INTO ${AUDIO_DB_TABLE_NAME} (key, value) VALUES (?, ?)`,
                        [key, value],
                        (_, { rows }) => {
                            // console.log('Row inserted successfully', rows);
                            return resolve(true);
                        },
                        (_, error): boolean => {
                            // console.error('Error inserting row:', error);
                            reject(error);
                            return false;
                        },
                    );
                },
                (error) => {
                    console.log('addEntry error 2', error);
                },
                // () => { console.log('addEntry success 2'); }
            );
        });
    } catch (error) {
        console.error('Error executing SQL query', error);
    }
    return false;
};

const removeEntry = (key: string): void => {
    db.transaction(
        (tx: SQLTransaction): void => {
            tx.executeSql(
                `DELETE FROM ${AUDIO_DB_TABLE_NAME} WHERE key = ?;`,
                [key],
                (_, result): void => {
                    /** console.log('Row removed successfully', result) */
                },
                (_, error): boolean => {
                    console.error('Error removing row:', error);
                    return false;
                },
            );
        },
        (error) => {
            console.log('removeEntry error 2', error);
        },
        // () => { console.log('removeEntry success 2'); }
    );
};

const getAudioEntry = async (key: string): Promise<IDbEntry | null> => {
    try {
        const result = await new Promise<IDbEntry>((resolve, reject) => {
            db.transaction(
                (tx) => {
                    tx.executeSql(
                        `SELECT * FROM ${AUDIO_DB_TABLE_NAME} WHERE key = ?`,
                        [key],
                        (_, { rows }) => resolve(rows.item(0)),
                        (_, error): boolean => {
                            reject(error);
                            return false;
                        },
                    );
                },
                (error) => {
                    console.log('getAudioEntry error 2', error);
                },
                // () => { console.log('getAudioEntry success 2'); }
            );
        });

        return result ?? null;
    } catch (error) {
        console.error('Error executing SQL query', error);
    }
    return null;
};

const getEntries = async (): Promise<IDbEntry[]> => {
    try {
        const result: IDbEntry[] = await new Promise<IDbEntry[]>((resolve, reject) => {
            db.transaction(
                (tx: SQLTransaction): void => {
                    tx.executeSql(
                        `SELECT * FROM ${AUDIO_DB_TABLE_NAME};`,
                        [],
                        (_, { rows }): void => {
                            let keys: IDbEntry[] = [];

                            for (let i = 0; i < rows.length; i++) {
                                keys.push(rows.item(i));
                            }
                            resolve(keys);
                        },
                        (_, error): boolean => {
                            reject(error);
                            return false;
                        },
                    );
                },
                (error) => {
                    console.log('getEntries error 2', error);
                },
                // () => { console.log('getEntries success 2'); }
            );
        });

        return result;
    } catch (error) {
        console.error('Error executing SQL query', error);
    }
    return [];
};

export const localDb = {
    close,
    createAudioTable,
    addEntry,
    removeEntry,
    getAudioEntry,
    getEntries,
};
