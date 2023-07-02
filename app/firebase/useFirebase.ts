import { collection, doc, DocumentData, getDocs, setDoc } from 'firebase/firestore';

import { db } from './firebase';
import { FirebaseCollection } from './FirebaseCollection';
import { useAppContext } from '../contexts/appContext/AppContextProvider';

interface IFirebase {
    handleFirebase: (fileName: string, data: string) => Promise<void>;
    getAudioDocumentNames: (languageDoc: DocumentData | undefined) => string[];
    getAudioLanguageDocData: (appCollection: FirebaseCollection) => Promise<DocumentData | undefined>;
}

export const useFirebase = (): IFirebase => {
    const { userProfile } = useAppContext();

    const setAudioFile = (fileName: string, data: string): void => {
        if (!userProfile.languageToLearn) {
            throw new Error('Cannot set audio file');
        }
        setDoc(doc(db, FirebaseCollection.Audio, userProfile.languageToLearn), { [fileName]: data }, { merge: true })
            .catch((e) => console.error('Error adding file to Firebase: ', e));
    };

    const getAudioLanguageDocData = async (appCollection: FirebaseCollection): Promise<DocumentData | undefined> => {
        const audioFilesQuery = await getDocs(collection(db, appCollection));
        return audioFilesQuery.docs.find((doc) => doc.id === userProfile.languageToLearn)?.data();
    };

    const getAudioDocumentNames = (languageDoc: DocumentData | undefined): string[] => {
        return languageDoc ? Object.keys(languageDoc) : [];
    };

    const checkFirebaseForFile = async (fileName: string): Promise<boolean> => {
        const languageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio);
        const docNames: string[] = await getAudioDocumentNames(languageDoc);
        return !!docNames?.find((file) => file === fileName);
    };

    const handleFirebase = async (fileName: string, data: string): Promise<void> => {
        const audioFileExists: boolean = await checkFirebaseForFile(fileName);
        if (!audioFileExists) {
            setAudioFile(fileName, data);
        }
    };

    return { handleFirebase, getAudioDocumentNames, getAudioLanguageDocData };
};
