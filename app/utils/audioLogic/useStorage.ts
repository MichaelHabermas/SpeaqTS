import * as FileSystem from 'expo-file-system';
import { DocumentData } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { useAppContext } from './../../contexts/appContext/AppContextProvider';
import { PollyVoice } from './PollyVoice';
import { SaveDirectory } from './SaveDirectory';
import { FirebaseCollection } from '../../firebase/FirebaseCollection';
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
    languageFilesLoaded: boolean;
    loadLanguageFiles: () => Promise<void>;
}

export const useStorage = (): IUseStorage => {
    const { userProfile } = useAppContext();
    const { handleFirebase, getAudioDocumentNames, getAudioLanguageDocData } = useFirebase();

    const [languageFilesLoaded, setLanguageFilesLoaded] = useState<boolean>(false);

    const constructLocalStorageUri = (fileName: string): string => {
        if (!AUDIO_DIR_URI) {
            throw new Error('AUDIO_DIR directory does not exist');
        }
        return `${AUDIO_DIR_URI}${fileName}.mp3`;
    };

    const constructLocalSaveDirectoryUri = (directory: SaveDirectory): string => {
        if (!BASE_SAVE_DIR_URI) {
            throw new Error('Base directory does not exist');
        }
        return `${BASE_SAVE_DIR_URI}${directory}`;
    };

    const directoryExists = (directory: SaveDirectory): Promise<boolean> => {
        const directoryUri: string = constructLocalSaveDirectoryUri(directory);

        return FileSystem.getInfoAsync(directoryUri)
            .then((result) => result.exists)
            .catch((error: Error) => {
                console.error('directoryExists() error', error);
                return false;
            });
    };

    /** Checks if directory exists. If not, creates it. */
    const createDirectory = async (directory: SaveDirectory): Promise<void> => {
        const directoryToCheckExists = await directoryExists(directory);

        if (!directoryToCheckExists) {
            const directoryUri: string = constructLocalSaveDirectoryUri(directory);

            await FileSystem.makeDirectoryAsync(directoryUri, { intermediates: true })
                .catch((error: Error) => console.error('createDirectory() error', error));
        } else {
            await readDirectory(directory);
        }
    };

    // Currently just for test purposes
    const readDirectory = async (directory: SaveDirectory): Promise<string[]> => {
        return await FileSystem.readDirectoryAsync(constructLocalSaveDirectoryUri(directory))
            .then((result) => result)
            .catch((error: Error) => {
                console.error('readDirectory() error', error);
                return [];
            });
    };

    // TODO: need to handle special chars and other langs for file name?
    const formatTextForUri = (text: string): string => text.replace(/[^a-zA-Z0-9]/g, '');

    const constructAudioFileKey = (text: string, speaker: PollyVoice): string => {
        if (!AUDIO_DIR_URI || !userProfile?.languageToLearn) {
            throw new Error('Cannot construct audio file key');
        }
        return `${speaker}_${formatTextForUri(text)}`;
    };

    const checkForAudioFile = (text: string, voiceId: PollyVoice | null): Promise<string | undefined> => {
        if (!AUDIO_DIR_URI || !voiceId) {
            throw new Error('Audio directory or voiceId does not exist');
        }
        const fileName: string = constructAudioFileKey(text, voiceId);
        
        return FileSystem.getInfoAsync(constructLocalStorageUri(fileName))
            .then((result) => result.exists ? fileName : undefined)
            .catch((error: Error) => {
                console.error('checkForAudioFile() error', error);
                return undefined;
            });
    };

    /** Logs out the file contents. **/
    const readLocalFile = async (fileUri: string): Promise<void> => {
        await FileSystem.readAsStringAsync(fileUri)
            .catch((error: Error) => console.error('readLocalFile() error', error));
    };

    /** Writes string data to provided file name. Strings only **/
    const writeDataToLocalStorage = async (fileUri: string, data: string, encoding: EncodingType = EncodingType.Base64): Promise<void> => {
        await FileSystem.writeAsStringAsync(fileUri, data, { encoding })
            .catch((error: Error) => console.error('writeDataToLocalStorage() error: ', error));
    };

    /** Writes a set of files to local storage. Strings only **/
    const writeFilesToLocalStorage = async (files: string[], fbLanguageDoc: DocumentData): Promise<void> => {
        await files.forEach(async (audioFile: string) => {
            const audioFileData: string = fbLanguageDoc[audioFile];
            if (audioFileData) {
                await writeDataToLocalStorage(constructLocalStorageUri(audioFile), audioFileData)
                    .catch((error: Error) => console.error('writeFilesToLocalStorage() error: ', error));
            }
        });
    };

    const saveAudioToStorage = async (fileName: string, data: string, voiceId: PollyVoice): Promise<void> => {
        const audioFile = await checkForAudioFile(fileName, voiceId);

        if (!audioFile) {
            await writeDataToLocalStorage(constructLocalStorageUri(fileName), data);
            await handleFirebase(fileName, data);
        }
    };

    const writeAudioFilesFromFB = async (): Promise<void> => {
        const localAudioFiles: string[] = await readDirectory(SaveDirectory.Audio);
        const fbLanguageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio);
        const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);

        if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
            const audioFilesToWriteToLocal: string[] = fbAudioFileKeys.filter((audioFile: string) => !localAudioFiles.includes(audioFile));
            await writeFilesToLocalStorage(audioFilesToWriteToLocal, fbLanguageDoc);
        }
    };

    //** Used to Replace all audio files in case of language output improvements */
    const replaceAllLocalAudioFiles = async (): Promise<void> => {
        const fbLanguageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio);
        const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);

        if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
            writeFilesToLocalStorage(fbAudioFileKeys, fbLanguageDoc);
        }
    };

    const loadLanguageFiles = async (): Promise<void> => {
        readDirectory(SaveDirectory.Audio);
        if (userProfile?.languageToLearn) {
            await writeAudioFilesFromFB()
                .then(() => setLanguageFilesLoaded(true))
                .catch((error: Error) => console.error('loadLanguageFiles() error: ', error));
        } else if (!userProfile?.languageToLearn && languageFilesLoaded) {
            setLanguageFilesLoaded(false);
        }
    };
 
    useEffect(() => {
        loadLanguageFiles();
    }, [userProfile]);

    return {
        saveAudioToStorage,
        constructAudioFileKey,
        checkForAudioFile,
        createDirectory,
        constructLocalStorageUri,
        languageFilesLoaded,
        loadLanguageFiles,
    };
};
