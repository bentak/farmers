import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import {
  getReactNativePersistence,
  initializeAuth
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAwSiG_SJUymfWVgm39MFbw-73HwPB1RdM",
  authDomain: "bikerslife-53ad2.firebaseapp.com",
  projectId: "bikerslife-53ad2",
  storageBucket: "bikerslife-53ad2.firebasestorage.app",
  messagingSenderId: "666295070890",
  appId: "1:666295070890:web:397bb650e474638f50a0d3",
  measurementId: "G-5RC2CP4WX2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
const db = getFirestore(app);

// Initialize Storage
const storage = getStorage(app);

// Initialize Functions
const functions = getFunctions(app);

export { app, auth, db, functions, storage };
