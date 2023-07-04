import { DocumentData } from 'firebase/firestore';
import { useEffect, useReducer, useState } from 'react';

import { checkForAudioFile, constructLocalStorageUri, readDirectory, writeDataToLocalStorage, writeFilesToLocalStorage } from './memoryStorageUtils';
import { SaveDirectory } from './SaveDirectory';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { FirebaseCollection } from '../../firebase/FirebaseCollection';
import { getAudioDocumentNames, getAudioLanguageDocData, handleFirebase } from '../../firebase/firebaseUtils';
import { AudioActionType } from '../audioLogic/AudioAction';
import { audioReducer } from '../audioLogic/audioReducer';
import { PollyVoice } from '../polly/PollyVoice';

interface IUseStorage {
    audioData: Record<string, string>;
    languageFilesLoaded: boolean;
    loadLanguageFiles: () => Promise<void>;
    saveAudioToStorage: (fileUri: string, data: string, voiceId: PollyVoice) => Promise<void>;
}

export const useStorage = (): IUseStorage => {
    const [audioData, audioDataDispatch] = useReducer(audioReducer, {});

    const { userProfile } = useAppContext();
    const { languageToLearn } = userProfile;

    const [languageFilesLoaded, setLanguageFilesLoaded] = useState<boolean>(false);

    const addFilesToAudioData = (audioFiles: Record<string, string>): void => {
        audioDataDispatch({
            type: AudioActionType.SetAudioData,
            payload: audioFiles,
        });
    };
    
    /** Used to Replace all audio files in case of language output improvements */
    const replaceAllLocalAudioFiles = async (): Promise<void> => {
        if (languageToLearn) {
            const fbLanguageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio, languageToLearn);
            const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);
    
            if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
                writeFilesToLocalStorage(fbAudioFileKeys, fbLanguageDoc);
            }
        } else {
            console.error('replaceAllLocalAudioFiles() error: languageToLearn is undefined');
        }
    };

    const saveAudioToStorage = async (fileName: string, data: string, voiceId: PollyVoice): Promise<void> => {
        const audioFile = await checkForAudioFile(fileName, voiceId);

        if (!audioFile) {
            const localUri: string = await constructLocalStorageUri(fileName);
            await writeDataToLocalStorage(localUri, data);

            if (languageToLearn) {
                await handleFirebase(fileName, data, languageToLearn);
            }
        }
    };

    const writeAudioFilesFromFB = async (): Promise<void> => {
        const localAudioFiles: string[] = await readDirectory(SaveDirectory.Audio);
        const fbLanguageDoc: DocumentData | undefined = languageToLearn ? await getAudioLanguageDocData(FirebaseCollection.Audio, languageToLearn) : undefined;
        const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);
    
        if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
            const audioFilesToWriteToLocal: string[] = fbAudioFileKeys.filter((audioFile: string) => !localAudioFiles.includes(audioFile));
            writeFilesToLocalStorage(audioFilesToWriteToLocal, fbLanguageDoc);
        }
    };

    const loadLanguageFiles = async (): Promise<void> => {
        await writeAudioFilesFromFB()
            .then(() => setLanguageFilesLoaded(true))
            .catch((error: Error) => console.error('loadLanguageFiles() error: ', error));
    };

    useEffect(() => {
        loadLanguageFiles();
    }, [userProfile]);

    return {
        audioData,
        languageFilesLoaded,
        loadLanguageFiles,
        saveAudioToStorage,
    };
};
