import { SQLiteRunResult, openDatabaseSync } from 'expo-sqlite';
import { Logger } from '@/src/utils/logger';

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

const db = openDatabaseSync(DB_NAME);

const close = (): void => db.closeSync();

const createAudioTable = (): Promise<void> =>
  db
    .execAsync(`CREATE TABLE IF NOT EXISTS ${AUDIO_DB_TABLE_NAME} (key TEXT UNIQUE PRIMARY KEY NOT NULL, value TEXT NOT NULL);`)
    .catch((error) => Logger.error('Error creating Audio Table query', error));

const addEntry = ({ key, value }: IDbEntry): Promise<SQLiteRunResult | void> =>
  db
    .runAsync(`INSERT OR REPLACE INTO ${AUDIO_DB_TABLE_NAME} (key, value) VALUES (?, ?);`, key, value)
    .catch((error) => Logger.error('Error adding entry', error));

const removeEntry = (key: string): Promise<SQLiteRunResult | void> =>
  db.runAsync(`DELETE FROM ${AUDIO_DB_TABLE_NAME} WHERE key = $key;`, { $key: key }).catch((error) => Logger.error('Error removing entry', error));

const getAudioEntry = async (key: string): Promise<IDbEntry | null> => {
  const statement = await db.prepareAsync(`SELECT * FROM ${AUDIO_DB_TABLE_NAME} WHERE key = $key;`);
  let res: IDbEntry | null = null;

  try {
    const result = await statement.executeAsync<IDbEntry>({ $key: key });
    res = (await result.getFirstAsync()) ?? null;
  } catch (error) {
    Logger.error('Error executing Get Audio Entry SQL query', error);
  } finally {
    await statement.finalizeAsync();
  }

  return res;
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
