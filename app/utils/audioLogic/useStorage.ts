import * as FileSystem from 'expo-file-system';
import React from 'react';

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { PollyVoice } from './PollyVoice';
import { SaveDirectory } from './SaveDirectory';
import { useFirebase } from '../../firebase/useFirebase';
import { EncodingType } from '../EncodingType';

const BASE_SAVE_DIR_URI: string | null = FileSystem.documentDirectory;
const AUDIO_DIR_URI: string | null = BASE_SAVE_DIR_URI ? `${BASE_SAVE_DIR_URI}${SaveDirectory.Audio}` : null;

interface IUseStorage {
    saveAudioToStorage: (fileUri: string, data: string, voiceId: PollyVoice) => Promise<void>;
    constructAudioFileKey: (text: string, speaker: PollyVoice) => string;
    checkForAudioFile: (text: string, voiceId: PollyVoice | null) => Promise<string | undefined>;
    createDirectory: (directory: SaveDirectory) => Promise<void>;
    constructLocalStorageUri: (fileName: string) => string;
}

export const useStorage = (): IUseStorage => {
    const { userProfile } = useAppContext();
    const { handleFirebase } = useFirebase();

    const directoryExists = (directory: SaveDirectory): Promise<boolean> => {
        if (!AUDIO_DIR_URI) {
            throw new Error('Base directory does not exist');
        }

        const directoryUri: string = `${BASE_SAVE_DIR_URI}${directory}`;

        return FileSystem.getInfoAsync(directoryUri)
            .then((result) => result.exists)
            .catch((error: Error) => {
                console.error('directoryExists error', error);
                return false;
            });
    };

    /** Checks if directory exists. If not, creates it. */
    const createDirectory = async (directory: SaveDirectory): Promise<void> => {
        const directoryToCheckExists = await directoryExists(directory);

        if (!directoryToCheckExists) {
            FileSystem.makeDirectoryAsync(`${FileSystem.documentDirectory}${directory}`, { intermediates: true })
                .then((result) => console.log('createDirectory SUCCESS', result))
                .catch((error: Error) => console.error('createDirectory error', error));
        }
    };

    // Currently just for test purposes
    const readDirectory = async (directory: SaveDirectory): Promise<void> => {
        await FileSystem.readDirectoryAsync(directory)
            .then((result) => console.log('FileSystem.readDirectoryAsync result', result))  
            .catch((error: Error) => console.error('FileSystem.readDirectoryAsync error', error));
    };

    // TODO: need to handle special chars and other langs for file name?
    const formatTextForUri = (text: string): string => text.replace(/[^a-zA-Z0-9]/g, '');

    const constructAudioFileKey = (text: string, speaker: PollyVoice): string => {
        if (!AUDIO_DIR_URI || !userProfile.languageToLearn) {
            throw new Error('Cannot construct audio file key');
        }
        return `${speaker}_${formatTextForUri(text)}`;
    };

    const constructLocalStorageUri = (fileName: string): string => `${AUDIO_DIR_URI}${fileName}`;

    const checkForAudioFile = (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
        if (!AUDIO_DIR_URI) {
            throw new Error('Audio directory does not exist');
        }
        if (!voiceId) {
            throw new Error('Must Provide VoiceId');
        }
        const fileName: string = constructAudioFileKey(text, voiceId);
        
        return FileSystem.getInfoAsync(constructLocalStorageUri(fileName))
            .then((result) => result.exists ? fileName : undefined)
            .catch((error: Error) => {
                console.error('checkForAudioFile error', error);
                return undefined;
            });
    };

    /** Logs out the file contents. **/
    const readLocalFile = async (fileUri: string): Promise<void> => {
        await FileSystem.readAsStringAsync(fileUri)
            .then((result) => console.log(fileUri, ': ', result.slice(0, 20)))
            .catch((error: Error) => console.error('readLocalFile() error', error));
    };

    /** Writes string data to provided file name. Strings only **/
    const writeDataToLocalStorage = async (fileUri: string, data: string, encoding: EncodingType = EncodingType.Base64): Promise<void> => {
        await FileSystem.writeAsStringAsync(fileUri, data, { encoding })
            .catch((error: Error) => console.error('writeDataToLocalStorage() error: ', error));
    };

    const saveAudioToStorage = async (fileName: string, data: string, voiceId: PollyVoice): Promise<void> => {
        const audioFile = await checkForAudioFile(fileName, voiceId);

        if (!audioFile) {
            await writeDataToLocalStorage(constructLocalStorageUri(fileName), data);
            await handleFirebase(fileName, data);
        }
    };

    return {
        saveAudioToStorage,
        constructAudioFileKey,
        checkForAudioFile,
        createDirectory,
        constructLocalStorageUri,
    };
};
