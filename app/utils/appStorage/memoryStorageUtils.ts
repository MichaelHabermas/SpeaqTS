import * as FileSystem from 'expo-file-system';

import { SaveDirectory } from './SaveDirectory';
import { hashStringToKey } from '../hashStringToKey';
import { PollyVoice } from '../polly/PollyVoice';

const BASE_SAVE_DIR_URI: string | null = FileSystem.documentDirectory;
const AUDIO_DIR_URI: string | null = BASE_SAVE_DIR_URI ? `${BASE_SAVE_DIR_URI}${SaveDirectory.Audio}` : null;

const constructLocalSaveDirectoryUri = (directory: SaveDirectory = SaveDirectory.Audio): string => {
    if (!BASE_SAVE_DIR_URI) {
        throw new Error('Base directory does not exist');
    }
    return `${BASE_SAVE_DIR_URI}${directory}`;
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

export const getAudioFileNamesFromLocal = async (directory: SaveDirectory = SaveDirectory.Audio): Promise<string[] | null> => {
    return await FileSystem.readDirectoryAsync(constructLocalSaveDirectoryUri(directory))
        .then((result) => result)
        .catch((error: Error) => {
            console.error('getAudioFileNamesFromLocal() error', error);
            return null;
        });
};

const deleteAllLocalFiles = async (directory: SaveDirectory = SaveDirectory.Audio): Promise<void> => {
    const fileNames: string[] | null = await getAudioFileNamesFromLocal(directory);

    if (fileNames) {
        const directoryUri: string = constructLocalSaveDirectoryUri(directory);

        for (const fileName of fileNames) {
            FileSystem.deleteAsync(`${directoryUri}${fileName}`)
                .catch((error: Error) => console.error('deleteAllLocalFiles() error', error));
        }
    }
};

export const constructLocalStorageUri = (fileKey: string): string => {
    if (!AUDIO_DIR_URI) {
        throw new Error('AUDIO_DIR directory does not exist');
    }
    return `${AUDIO_DIR_URI}${fileKey}`;
};

export const constructAudioFileKey = async (text: string, speaker: PollyVoice): Promise<string> => {
    if (!AUDIO_DIR_URI) {
        throw new Error('Cannot construct audio file key');
    }
    const audioFile: string = await hashStringToKey(text);
    return `${speaker}_${audioFile}.mp3`;
};

/** Logs out the file contents. **/
const getLocalFileData = async (fileUri: string): Promise<string | undefined> => {
    return await FileSystem.readAsStringAsync(fileUri).then((res) => {
        return res;
    }).catch(() => undefined);
};

export const checkForAudioFile = async (text: string, voiceId: PollyVoice): Promise<string | undefined> => {
    if (!AUDIO_DIR_URI) {
        throw new Error('Audio directory does not exist');
    }
    const fileKey: string = await constructAudioFileKey(text, voiceId);
    const localUri: string = constructLocalStorageUri(fileKey);
    return await getLocalFileData(localUri);
};

/** Writes string data to provided file name. Strings only **/
export const writeDataToLocalStorage = async (fileUri: string, data: string): Promise<void> => {
    await FileSystem.writeAsStringAsync(fileUri, data)
        .catch((error: Error) => console.error('writeDataToLocalStorage() error: ', error));
};

/** Writes a set of files to local storage. Strings only **/
// export function writeFilesToLocalStorage(files: string[], fbLanguageDoc: DocumentData): void {
//     files.forEach(async (audioFile: string) => {
//         const audioFileData: string = fbLanguageDoc[audioFile];

//         if (audioFileData) {
//             const localUri: string = constructLocalStorageUri(audioFile);
//             await writeDataToLocalStorage(localUri, audioFileData)
//                 .catch((error: Error) => console.error('writeFilesToLocalStorage() error: ', error));
//         }
//     });
// }
