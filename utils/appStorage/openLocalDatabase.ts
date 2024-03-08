import { documentDirectory, downloadAsync, getInfoAsync, makeDirectoryAsync } from 'expo-file-system';
// import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { Asset } from 'expo-asset';
// import { noop } from 'lodash';

const LOCAL_SPEAQ_DB_DIR = documentDirectory + 'SQLite';
export const DB_NAME = 'localSpeaqDb.db';
const LOCAL_SPEAQ_DB_NAME = LOCAL_SPEAQ_DB_DIR + '/' + DB_NAME;

// interface WebOpType { transaction: () => { executeSql: () => void; }; }

// pathToDatabaseFile: wuuuut
export const openLocalDatabase = (): SQLite.SQLiteDatabase => {
    // This won't work on Web
    // if (Platform.OS === 'web') {
    //     return { transaction: () => ({ executeSql: (): void => noop() }) };
    // }
    // const localDb = await getInfoAsync(LOCAL_SPEAQ_DB_DIR).catch((e) => console.error('Error loading localDb: ', e));
    
    // if (!localDb?.exists) {
    //     await makeDirectoryAsync(LOCAL_SPEAQ_DB_DIR).catch((err) => console.warn('Error creating db dir', err));
    // }

    // const asset = Asset.fromModule(require(`../../assets/database/localSpeaqDb.db`));
    // const assetUri: string = asset.uri;

    // await downloadAsync(assetUri, LOCAL_SPEAQ_DB_NAME).catch((err) => console.warn('Error downloadAsync open db', err));
    
    return SQLite.openDatabase(DB_NAME);
};
