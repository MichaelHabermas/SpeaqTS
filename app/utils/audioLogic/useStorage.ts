import * as FileSystem from 'expo-file-system';
import React, { useEffect } from 'react';

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { SaveDirectory } from './SaveDirectory';

enum EncodingType {
    UTF8 = FileSystem.EncodingType.UTF8,
    Base64 = FileSystem.EncodingType.Base64,
}    

const BASE_SAVE_DIR_URI: string | null = FileSystem.documentDirectory;
const AUDIO_DIR_URI: string | null = BASE_SAVE_DIR_URI ? `${BASE_SAVE_DIR_URI}${SaveDirectory.Audio}` : null;

interface IUseStorage {
    saveMP3ToLocalStorage: (fileUri: string, data: string) => Promise<void>;
    constructAudioFileUri: (text: string) => string;
    checkForAudioFile: (text: string) => Promise<string | undefined>;
    createDirectory: (directory: SaveDirectory) => Promise<void>;
}

export const useStorage = (): IUseStorage => {
    const { userProfile } = useAppContext();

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

    /**
     * Checks if directory exists. If not, creates it.
     */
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

    const formatTextForUri = (text: string): string => text.replace(/[^a-zA-Z0-9]/g, '');

    // const constructAudioFileUri = (text: string, gender: Gender): string => {
    const constructAudioFileUri = (text: string): string => {
        if (!AUDIO_DIR_URI) {
            throw new Error('Audio directory does not exist.');
        } else if (!userProfile.languageToLearn) {
            throw new Error('Language to learn not set.');
        }
        // add gender? Pass from character?
        // return `${AUDIO_DIR_URI}${userProfile.languageToLearn}_${gender}_${formatTextForUri(text)}.mp3`;
        return `${AUDIO_DIR_URI}${userProfile.languageToLearn}_${formatTextForUri(text)}.mp3`;
    };

    const checkForAudioFile = (text: string): Promise<string | undefined> => {
        if (!AUDIO_DIR_URI) {
            throw new Error('Audio directory does not exist');
        }
        const fileUri: string = constructAudioFileUri(text);
        
        return FileSystem.getInfoAsync(fileUri)
            .then((result) => {
                if (result.exists) {
                    return fileUri;
                } 
                return undefined;
            })
            .catch((error: Error) => {
                console.error('checkForAudioFile error', error);
                return undefined;
            });
    };

    /**
     * Logs out the file contents.
     **/
    const readfile = async (fileUri: string): Promise<void> => {
        await FileSystem.readAsStringAsync(fileUri)
            .then((result) => console.log(fileUri, ': ', result.slice(0, 20)))
            .catch((error: Error) => console.error('readfile() error', error));
    };

    /**
     * Writes string data to provided file name. Currently only works with strings.
     **/
    const writeDataToFile = async (fileUri: string, data: string, encoding: EncodingType = EncodingType.Base64): Promise<void> => {
        await FileSystem.writeAsStringAsync(fileUri, data, { encoding })
            .catch((error: Error) => console.error('writeDataToFile() error: ', error));

        await readfile(fileUri); // optional, for testing
    };

    const saveMP3ToLocalStorage = async (fileUri: string, data: string): Promise<void> => {
        const audioFile = await checkForAudioFile(fileUri);

        if (!audioFile) {
            writeDataToFile(fileUri, data);
        } else {
            console.warn('File already exists', fileUri);
        }
    };

    return {
        saveMP3ToLocalStorage,
        constructAudioFileUri,
        checkForAudioFile,
        createDirectory,
    };
};
