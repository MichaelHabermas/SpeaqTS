import { DocumentData } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { constructLocalStorageUri, writeDataToLocalStorage } from './memoryStorageUtils';
import { SaveDirectory } from './SaveDirectory';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { FirebaseCollection } from '../../firebase/FirebaseCollection';
import { getAudioDocumentNames, getAudioLanguageDocData, handleFirebase } from '../../firebase/firebaseUtils';

interface IUseStorage {
    languageFilesLoaded: boolean;
    // loadLanguageFiles: () => Promise<void>;
    saveAudioToStorage: (fileKey: string, data: string) => void;
}

export const useStorage = (): IUseStorage => {
    const { userProfile } = useAppContext();
    const { languageToLearn } = userProfile;

    const [languageFilesLoaded, setLanguageFilesLoaded] = useState<boolean>(false);

    
    /** Used to Replace all audio files in case of language output improvements */
    // const replaceAllLocalAudioFiles = async (): Promise<void> => {
    //     if (languageToLearn) {
    //         const fbLanguageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio, languageToLearn);
    //         const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);
    
    //         if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
    //             writeFilesToLocalStorage(fbAudioFileKeys, fbLanguageDoc);
    //         }
    //     } else {
    //         console.error('replaceAllLocalAudioFiles() error: languageToLearn is undefined');
    //     }
    // };

    const saveAudioToStorage = (fileKey: string, data: string): void => {
        const localUri: string = constructLocalStorageUri(fileKey);
        writeDataToLocalStorage(localUri, data);
        languageToLearn && handleFirebase(fileKey, data, languageToLearn);
    };

    // const writeAudioFilesFromFB = async (): Promise<void> => {
    //     const localAudioFileKeys: string[] | null = await getAudioFileNamesFromLocal(SaveDirectory.Audio);
    //     const fbLanguageDoc: DocumentData | undefined = languageToLearn ? await getAudioLanguageDocData(FirebaseCollection.Audio, languageToLearn) : undefined;
    //     const fbAudioFileKeys: string[] = getAudioDocumentNames(fbLanguageDoc);

    //     if (fbAudioFileKeys.length > 0 && fbLanguageDoc) {
    //         const audioFilesToWriteToLocal: string[] = fbAudioFileKeys.filter((audioFile: string) => !localAudioFileKeys?.includes(audioFile));
    //         writeFilesToLocalStorage(audioFilesToWriteToLocal, fbLanguageDoc);
    //     }
    // };

    // const loadLanguageFiles = async (): Promise<void> => {
    //     await writeAudioFilesFromFB()
    //         .then(() => setLanguageFilesLoaded(true))
    //         .catch((error: Error) => console.error('loadLanguageFiles() error: ', error));
    // };
 
    // useEffect(() => {
    //     loadLanguageFiles();
    // }, [userProfile.languageToLearn]);

    return {
        languageFilesLoaded,
        // loadLanguageFiles,
        saveAudioToStorage,
    };
};
