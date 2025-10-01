import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDlXJXfvl_HV_Az8akLxpaOu-y-Oze_isA",
  authDomain: "adbeam.firebaseapp.com",
  projectId: "adbeam",
  storageBucket: "adbeam.firebasestorage.app",
  messagingSenderId: "413534942519",
  appId: "1:413534942519:web:4cc6ac5d9df8cb6ca896b2"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
