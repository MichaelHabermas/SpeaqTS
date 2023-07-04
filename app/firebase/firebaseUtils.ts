import { collection, doc, DocumentData, getDocs, setDoc } from 'firebase/firestore';

import { db } from './firebase';
import { FirebaseCollection } from './FirebaseCollection';
import { Language } from '../ts/enums/Language';

const setAudioFile = (fileName: string, data: string, learningLanguage: Language): void => {
    setDoc(doc(db, FirebaseCollection.Audio, learningLanguage), { [fileName]: data }, { merge: true })
        .catch((e) => console.error('Error adding file to Firebase: ', e));
};

const checkFirebaseForFile = async (fileName: string, learningLanguage: Language): Promise<boolean> => {
    const languageDoc: DocumentData | undefined = await getAudioLanguageDocData(FirebaseCollection.Audio, learningLanguage);
    const docNames: string[] = await getAudioDocumentNames(languageDoc);
    return !!docNames?.find((file) => file === fileName);
};

export const getAudioLanguageDocData = async (appCollection: FirebaseCollection, learningLanguage: Language): Promise<DocumentData | undefined> => {
    const audioFilesQuery = await getDocs(collection(db, appCollection));
    return audioFilesQuery.docs.find((doc) => doc.id === learningLanguage)?.data();
};

export const getAudioDocumentNames = (languageDoc: DocumentData | undefined): string[] => {
    return languageDoc ? Object.keys(languageDoc) : [];
};

export const handleFirebase = async (fileName: string, data: string, learningLanguage: Language): Promise<void> => {
    const audioFileExists: boolean = await checkFirebaseForFile(fileName, learningLanguage);
    if (!audioFileExists) {
        setAudioFile(fileName, data, learningLanguage);
    }
};
