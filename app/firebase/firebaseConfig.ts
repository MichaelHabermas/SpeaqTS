import { FB_apiKey, FB_appId, FB_authDomain, FB_measurementId, FB_messagingSenderId, FB_projectId, FB_storageBucket } from '@env';

const firebaseConfig = {
    apiKey: FB_apiKey,
    authDomain: FB_authDomain,
    projectId: FB_projectId,
    storageBucket: FB_storageBucket,
    messagingSenderId: FB_messagingSenderId,
    appId: FB_appId,
    measurementId: FB_measurementId,
};

export { firebaseConfig };
