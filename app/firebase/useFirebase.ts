import { addDoc, collection, getDocs, getFirestore } from 'firebase/firestore';

import { db } from './firebase';

interface IFirebase {
    uploadAudioFile: (filename: string, data: string) => Promise<void>
}

export const useFirebase = (): IFirebase => {

    const uploadAudioFile = async (filename: string, data: string): Promise<void> => {
        try {
            const docRef = await addDoc(collection(db, 'audioFiles'), {
                filename,
                data,
            });
            console.log('Document written with ID: ', docRef);
        } catch (e) {
            console.error('Error adding document: ', e);
        }
    };

    return { uploadAudioFile };
};
