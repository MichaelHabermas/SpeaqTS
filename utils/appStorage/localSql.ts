import { openDatabase, SQLiteDatabase, SQLTransaction } from 'expo-sqlite';

const DB_NAME = 'localSpeaqDb.db';
const audioDbTableName = 'audio';

export interface IDbEntry {
    key: string,
    value: string;
}

const openLocalDatabase = (): SQLiteDatabase => openDatabase(DB_NAME);

const db = openLocalDatabase();

const close = (): void => db.closeSync();

const createAudioTable = (): void => {
    db.transaction((tx: SQLTransaction): void => {
        tx.executeSql(
            `CREATE TABLE IF NOT EXISTS ${audioDbTableName} (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);`,
            [],
            (_, res): void => console.log('Success creating Audio Table.'),
            (_, error): boolean => {
                console.error('Error creating Audio Table:', error);
                return false;
            }
        );
    });
};

const addEntry = ({ key, value }: IDbEntry): void => {
    db.transaction((tx: SQLTransaction): void => {
        tx.executeSql(
            `INSERT INTO ${audioDbTableName} (key, value) VALUES (?, ?);`,
            [key, value],
            (_, result): void => console.log('Row inserted successfully', result.rows),
            (_, error): boolean => {
                console.error('Error inserting row:', error);
                return false;
            }
        );
    });
};

const removeEntry = (key: string): void => {
    db.transaction((tx: SQLTransaction): void => {
        tx.executeSql(
            `DELETE FROM ${audioDbTableName} WHERE key = ?;`,
            [key],
            (_, result): void => console.log('Row removed successfully', result),
            (_, error): boolean => {
                console.error('Error removing row:', error);
                return false;
            }
        );
    });
};

const getAudioEntry = async (key: string): Promise<string | null> => {
    try {
        const result = await new Promise<string>((resolve, reject) => {
            db.transaction((tx) => {
                tx.executeSql(
                    `SELECT * FROM ${audioDbTableName} WHERE key = ?`,
                    [key],
                    (_, { rows }) => resolve(rows.item(0)?.value),
                    (_, error): boolean => {
                        reject(error);
                        return false;
                    }
                );
            });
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
            db.transaction((tx: SQLTransaction): void => {
                tx.executeSql(
                    `SELECT * FROM ${audioDbTableName};`,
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
                    }
                );
            });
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
