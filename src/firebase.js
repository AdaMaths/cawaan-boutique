import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Remplace ces valeurs par celles de ton projet Firebase.
const firebaseConfig = {
  apiKey: "A_REMPLACER", authDomain: "A_REMPLACER", projectId: "A_REMPLACER",
  storageBucket: "A_REMPLACER", messagingSenderId: "A_REMPLACER", appId: "A_REMPLACER"
};
const configured = Object.values(firebaseConfig).every(v => v && v !== "A_REMPLACER");
export const firebaseReady = configured;
export const app = configured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;