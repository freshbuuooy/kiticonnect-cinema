// Firebase initialization - replace the config placeholders with your Firebase project's values.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAxZbohnetU5_O67YavM9o_UDlGCl_tgUI",
  authDomain: "kiticonnect.firebaseapp.com",
  projectId: "kiticonnect",
  storageBucket: "kiticonnect.firebasestorage.app",
  messagingSenderId: "9482537662",
  appId: "1:9482537662:web:feb4fc82cd5939b06a6cef",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();

// For Facebook you may request additional scopes if needed:
// facebookProvider.addScope('email');

export default app;
