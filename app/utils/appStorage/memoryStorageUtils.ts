import * as FileSystem from 'expo-file-system';
import { DocumentData } from 'firebase/firestore';

import { SaveDirectory } from './SaveDirectory';
import { EncodingType } from '../EncodingType';
import { hashStringToKey } from '../hashStringToKey';
import { PollyVoice } from '../polly/PollyVoice';

const BASE_SAVE_DIR_URI: string | null = FileSystem.documentDirectory;
const AUDIO_DIR_URI: string | null = BASE_SAVE_DIR_URI ? `${BASE_SAVE_DIR_URI}${SaveDirectory.Audio}` : null;

const constructLocalSaveDirectoryUri = (directory: SaveDirectory): string => {
    if (!BASE_SAVE_DIR_URI) {
        throw new Error('Base directory does not exist');
    }
    return `${BASE_SAVE_DIR_URI}${directory}`;
};

export const constructLocalStorageUri = async (fileName: string): Promise<string> => {
    if (!AUDIO_DIR_URI) {
        throw new Error('AUDIO_DIR directory does not exist');
    }
    const audioFile: string = await hashStringToKey(fileName);
    return `${AUDIO_DIR_URI}${audioFile}.mp3`;
};

export const constructAudioFileKey = async (text: string, speaker: PollyVoice): Promise<string> => {
    if (!AUDIO_DIR_URI) {
        throw new Error('Cannot construct audio file key');
    }
    const audioFile: string = await hashStringToKey(text);
    return `${speaker}_${audioFile}`;
};

const localDirectoryExists = async (directory: SaveDirectory): Promise<boolean> => {
    const directoryUri: string = constructLocalSaveDirectoryUri(directory);

    try {
        const result = await FileSystem.getInfoAsync(directoryUri);
        return result.exists;
    } catch (error) {
        console.error('localDirectoryExists() error', error);
        return false;
    }
};

/** Checks if directory exists. If not, creates it. */
export const createDirectory = async (directory: SaveDirectory): Promise<void> => {
    const directoryToCheckExists = await localDirectoryExists(directory);

    if (!directoryToCheckExists) {
        const directoryUri: string = constructLocalSaveDirectoryUri(directory);

        await FileSystem.makeDirectoryAsync(directoryUri, { intermediates: true })
            .catch((error: Error) => console.error('createDirectory() error', error));
    }
};

// Currently just for test purposes
export const readDirectory = async (directory: SaveDirectory): Promise<string[]> => {
    return await FileSystem.readDirectoryAsync(constructLocalSaveDirectoryUri(directory))
        .then((result) => result)
        .catch((error: Error) => {
            console.error('readDirectory() error', error);
            return [];
        });
};

export const checkForAudioFile = async (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
    if (!AUDIO_DIR_URI || !voiceId) {
        throw new Error('Audio directory or voiceId does not exist');
    }
    const fileName: string = await constructAudioFileKey(text, voiceId);
    const localUri: string = await constructLocalStorageUri(fileName);
    
    return FileSystem.getInfoAsync(localUri)
        .then((result) => result.exists ? fileName : undefined)
        .catch((error: Error) => {
            console.error('checkForAudioFile() error', error);
            return undefined;
        });
};

/** Logs out the file contents. **/
export const readLocalFile = async (fileUri: string): Promise<void> => {
    await FileSystem.readAsStringAsync(fileUri)
        .catch((error: Error) => console.error('readLocalFile() error', error));
};

/** Writes string data to provided file name. Strings only **/
export const writeDataToLocalStorage = async (fileUri: string, data: string, encoding: EncodingType = EncodingType.Base64): Promise<void> => {
    await FileSystem.writeAsStringAsync(fileUri, data, { encoding })
        .catch((error: Error) => console.error('writeDataToLocalStorage() error: ', error));
};

/** Writes a set of files to local storage. Strings only **/
export function writeFilesToLocalStorage(files: string[], fbLanguageDoc: DocumentData): void {
    files.forEach(async (audioFile: string) => {
        const audioFileData: string = fbLanguageDoc[audioFile];

        if (audioFileData) {
            const localUri: string = await constructLocalStorageUri(audioFile);
            await writeDataToLocalStorage(localUri, audioFileData)
                .catch((error: Error) => console.error('writeFilesToLocalStorage() error: ', error));
        }
    });
}
