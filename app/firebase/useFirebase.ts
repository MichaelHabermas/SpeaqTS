import { collection, doc, getDocs, setDoc } from 'firebase/firestore';

import { db } from './firebase';

interface IFirebase {
    handleFirebase: (fileName: string, data: string) => Promise<void>
}

export const useFirebase = (): IFirebase => {
    const audioCollection = 'audio';

    const setAudioFile = async (fileName: string, data: string): Promise<void> => {
        try {
            await setDoc(doc(db, audioCollection, fileName), { data });
        } catch (e) {
            console.error('Error adding document: ', e);
        }
    };

    const getAudioDocumentNames = async (): Promise<string[]> => {
        const audioFilesQuery = await getDocs(collection(db, audioCollection));
        return audioFilesQuery.docs.map((doc) => doc.id);
    };

    const checkFirebaseForFile = async (fileName: string): Promise<boolean> => {
        const docNames = await getAudioDocumentNames();
        const audioFile = docNames.find((file) => file === fileName);
        return !!audioFile;
    };

    const handleFirebase = async (fileName: string, data: string): Promise<void> => {
        const audioFileExists = await checkFirebaseForFile(fileName);
        if (!audioFileExists) {
            await setAudioFile(fileName, data);
        }
    };

    return { handleFirebase };
};
