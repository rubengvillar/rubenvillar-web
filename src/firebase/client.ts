import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";

let _app: any;
let _db: any;
let _auth: any;
let _storage: any;

export const getFirebaseApp = () => {
  if (_app) return _app;
  
  const config = {
    apiKey: (globalThis as any).PUBLIC_FIREBASE_API_KEY || import.meta.env.PUBLIC_FIREBASE_API_KEY,
    authDomain: (globalThis as any).PUBLIC_FIREBASE_AUTH_DOMAIN || import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: (globalThis as any).PUBLIC_FIREBASE_PROJECT_ID || import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: (globalThis as any).PUBLIC_FIREBASE_STORAGE_BUCKET || import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: (globalThis as any).PUBLIC_FIREBASE_MESSAGING_SENDER_ID || import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: (globalThis as any).PUBLIC_FIREBASE_APP_ID || import.meta.env.PUBLIC_FIREBASE_APP_ID,
  };

  const apps = getApps();
  _app = !apps.length ? initializeApp(config) : apps[0];
  return _app;
};

// Getters exportados para inicialización perezosa
export const getDb = () => _db || (_db = getFirestore(getFirebaseApp()));
export const getAuth = () => _auth || (_auth = getAuth(getFirebaseApp()));
export const getStorage = () => _storage || (_storage = getStorage(getFirebaseApp()));

// Proxies para compatibilidad hacia atrás: permiten usar `db`, `auth`, `storage` directamente
// inicializándose de forma diferida (lazy) en el primer acceso en lugar de en el tiempo de carga del módulo.
export const db = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getDb();
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});

export const auth = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getAuth();
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});

export const storage = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getStorage();
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});



// Soporte opcional para emuladores locales
if (import.meta.env.DEV && import.meta.env.PUBLIC_USE_EMULATORS === 'true') {
  try {
    connectFirestoreEmulator(db, '127.0.0.1', 8081);
    connectAuthEmulator(auth, 'http://127.0.0.1:9099');
    connectStorageEmulator(storage, '127.0.0.1', 9199);
    console.log('Firebase Emulators connected');
  } catch (e) {
    console.warn('Firebase Emulators connection failed:', e);
  }
}
