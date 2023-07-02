import { collection, doc, getDocs, setDoc } from 'firebase/firestore';

import { db } from './firebase';
import { useAppContext } from '../contexts/appContext/AppContextProvider';

interface IFirebase {
    handleFirebase: (fileName: string, data: string) => Promise<void>
}

export const useFirebase = (): IFirebase => {
    const { userProfile } = useAppContext();

    const audioCollection = 'audio';

    const setAudioFile = (fileName: string, data: string): void => {
        if (!userProfile.languageToLearn) {
            throw new Error('Cannot set audio file');
        }
        setDoc(doc(db, audioCollection, userProfile.languageToLearn), { [fileName]: data }, { merge: true })
            .catch((e) => console.error('Error adding file to Firebase: ', e));
    };

    const getAudioDocumentNames = async (): Promise<string[] | undefined> => {
        const audioFilesQuery = await getDocs(collection(db, audioCollection));
        const languageDoc = audioFilesQuery.docs.find((doc) => doc.id === userProfile.languageToLearn)?.data();
        return languageDoc ? Object.keys(languageDoc) : undefined;
    };

    const checkFirebaseForFile = async (fileName: string): Promise<boolean> => {
        const docNames = await getAudioDocumentNames();
        return !!docNames?.find((file) => file === fileName);
    };

    const handleFirebase = async (fileName: string, data: string): Promise<void> => {
        const audioFileExists = await checkFirebaseForFile(fileName);
        if (!audioFileExists) {
            setAudioFile(fileName, data);
        }
    };

    return { handleFirebase };
};
