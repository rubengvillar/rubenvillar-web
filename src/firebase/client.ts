import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";

let _app: any;
let _db: any;
let _auth: any;
let _storage: any;
let _initialized = false;

const initializeFirebase = () => {
  if (_initialized) return _app;
  
  const config = {
    apiKey: (globalThis as any).PUBLIC_FIREBASE_API_KEY || import.meta.env.PUBLIC_FIREBASE_API_KEY,
    authDomain: (globalThis as any).PUBLIC_FIREBASE_AUTH_DOMAIN || import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: (globalThis as any).PUBLIC_FIREBASE_PROJECT_ID || import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: (globalThis as any).PUBLIC_FIREBASE_STORAGE_BUCKET || import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: (globalThis as any).PUBLIC_FIREBASE_MESSAGING_SENDER_ID || import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: (globalThis as any).PUBLIC_FIREBASE_APP_ID || import.meta.env.PUBLIC_FIREBASE_APP_ID,
  };

  // Guard valid config
  const hasApiKey = !!config.apiKey;
  
  if (hasApiKey) {
    const apps = getApps();
    _app = !apps.length ? initializeApp(config) : apps[0];
  }
  
  // Always initialize db, auth, storage (even if null) to prevent infinite proxy loops
  _db = hasApiKey ? getFirestore(_app) : null;
  _auth = hasApiKey ? getAuth(_app) : null;
  _storage = hasApiKey ? getStorage(_app) : null;
  _initialized = true;
  
  return _app;
};

export const getFirebaseApp = () => {
  if (_initialized && _app) return _app;
  initializeFirebase();
  return _app;
};

export const getDb = () => {
  if (!_initialized) initializeFirebase();
  return _db;
};

export const getAuth = () => {
  if (!_initialized) initializeFirebase();
  return _auth;
};

export const getStorage = () => {
  if (!_initialized) initializeFirebase();
  return _storage;
};

// Proxies para compatibilidad hacia atrás: permiten usar `db`, `auth`, `storage` directamente
// inicializándose de forma diferida (lazy) en el primer acceso en lugar de en el tiempo de carga del módulo.
export const db = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getDb();
    if (!instance) {
      throw new Error(`[Firebase] Firestore not initialized. Check PUBLIC_FIREBASE_API_KEY is set in Cloudflare Environment Variables. Path: ${String(prop)}`);
    }
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});

export const auth = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getAuth();
    if (!instance) {
      throw new Error(`[Firebase] Auth not initialized. Check PUBLIC_FIREBASE_API_KEY is set in Cloudflare Environment Variables. Path: ${String(prop)}`);
    }
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});

export const storage = new Proxy({} as any, {
  get: (target, prop) => {
    const instance = getStorage();
    if (!instance) {
      throw new Error(`[Firebase] Storage not initialized. Check PUBLIC_FIREBASE_API_KEY is set in Cloudflare Environment Variables. Path: ${String(prop)}`);
    }
    const val = (instance as any)[prop];
    return typeof val === 'function' ? val.bind(instance) : val;
  }
});



// Soporte opcional para emuladores locales
if (import.meta.env.DEV && import.meta.env.PUBLIC_USE_EMULATORS === 'true') {
  try {
    const firebaseDb = getDb();
    const firebaseAuth = getAuth();
    const firebaseStorage = getStorage();
    
    if (firebaseDb) connectFirestoreEmulator(firebaseDb, '127.0.0.1', 8081);
    if (firebaseAuth) connectAuthEmulator(firebaseAuth, 'http://127.0.0.1:9099');
    if (firebaseStorage) connectStorageEmulator(firebaseStorage, '127.0.0.1', 9199);
    
    console.log('Firebase Emulators connected');
  } catch (e) {
    console.warn('Firebase Emulators connection failed:', e);
  }
}
