// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyB6cBjCLotZOSdV0JXugxY4yVi5uNere0E",
    authDomain: "mma202.firebaseapp.com",
    projectId: "mma202",
    storageBucket: "mma202.firebasestorage.app",
    messagingSenderId: "704789183111",
    appId: "1:704789183111:web:18f926e19380e507b95622",
    measurementId: "G-DQ15DNVJTS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
const db = getFirestore(app);
export { app, auth, db };