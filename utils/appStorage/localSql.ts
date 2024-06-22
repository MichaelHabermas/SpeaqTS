import * as SQLite from 'expo-sqlite';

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

const db = SQLite.openDatabaseSync(DB_NAME);

const close = (): void => db.closeSync();

const createAudioTable = async (): Promise<void> => {
  const statement = await db.prepareAsync(`CREATE TABLE IF NOT EXISTS ${AUDIO_DB_TABLE_NAME} (key TEXT UNIQUE PRIMARY KEY NOT NULL, value TEXT NOT NULL);`);

  try {
    await statement.executeAsync();
  } catch (error) {
    console.error('Error creating Audio Table query', error);
  }
};

const addEntry = async ({ key, value }: IDbEntry): Promise<boolean> => {
  const statement = await db.prepareAsync(`INSERT OR REPLACE INTO ${AUDIO_DB_TABLE_NAME} (key, value) VALUES ($key, $value)`);

  try {
    await statement.executeAsync({ $key: key, $value: value });
  } catch (error) {
    console.error('Error executing add Entry SQL query', error);
  }

  return false;
};

const removeEntry = async (key: string): Promise<void> => {
  const statement = await db.prepareAsync(`DELETE FROM ${AUDIO_DB_TABLE_NAME} WHERE key = $key;`);

  try {
    await statement.executeAsync({ $key: key });
  } catch (error) {
    console.error('Error executing removeEntry SQL query', error);
  }
};

const getAudioEntry = async (key: string): Promise<IDbEntry | null> => {
  const statement = await db.prepareAsync(`SELECT * FROM ${AUDIO_DB_TABLE_NAME} WHERE key = $key;`);

  try {
    let result = await statement.executeAsync<IDbEntry>({ $key: key });
    return result.getFirstAsync() ?? null;
  } catch (error) {
    console.error('Error executing Get Audio Entry SQL query', error);
  }

  return null;
};

const getEntries = async (): Promise<IDbEntry[]> => db.getAllAsync<IDbEntry>(`SELECT * FROM ${AUDIO_DB_TABLE_NAME};`);

export const localDb = {
  close,
  createAudioTable,
  addEntry,
  removeEntry,
  getAudioEntry,
  getEntries,
};
