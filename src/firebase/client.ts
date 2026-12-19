import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env["PUBLIC_FIREBASE_API_KEY"],
  authDomain: import.meta.env["PUBLIC_FIREBASE_AUTH_DOMAIN"],
  projectId: import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"],
  storageBucket: import.meta.env["PUBLIC_FIREBASE_STORAGE_BUCKET"],
  messagingSenderId: import.meta.env["PUBLIC_FIREBASE_MESSAGING_SENDER_ID"],
  appId: import.meta.env["PUBLIC_FIREBASE_APP_ID"],
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Soporte para emuladores locales en desarrollo
if (import.meta.env.DEV) {
  // Solo conectar si no han sido conectados previamente
  // (Evita errores de re-inicialización en Astro dev)
  try {
    connectFirestoreEmulator(db, '127.0.0.1', 8081);
    connectAuthEmulator(auth, 'http://127.0.0.1:9099');
    connectStorageEmulator(storage, '127.0.0.1', 9199);
    console.log('Firebase Emulators connected');
  } catch (e) {
    // Silently ignore if already connected
  }
}
