import { collection, addDoc, getDocs, doc, updateDoc, query, where, orderBy, type QuerySnapshot } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { type Message, type Notification } from '@/libs/schemas/messages/msg.schema';

// Colecciones
const MESSAGES_COL = 'messages';
const NOTIFICATIONS_COL = 'notifications';
const FIRESTORE_TIMEOUT_MS = 2000;

/** Mensajes */
export async function sendMessage(data: Omit<Message, 'id' | 'createdAt' | 'read'>) {
  const now = new Date();
  const docData = {
    ...data,
    createdAt: now,
    read: false,
  };
  const ref = collection(db, MESSAGES_COL);
  const docRef = await addDoc(ref, docData);
  return { id: docRef.id, ...docData } as Message;
}

export async function getMessages(filters?: { recipientId?: string; read?: boolean }) {
  if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) return [];
  
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const ref = collection(db, MESSAGES_COL);
    let q = query(ref, orderBy('createdAt', 'desc'));

    if (filters?.recipientId) {
      q = query(q, where('recipientId', '==', filters.recipientId));
    }
    if (filters?.read !== undefined) {
      q = query(q, where('read', '==', filters.read));
    }

    const timeoutPromise = new Promise<QuerySnapshot>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Firestore messages timeout')), FIRESTORE_TIMEOUT_MS);
    });

    const snap = await Promise.race([getDocs(q), timeoutPromise]) as QuerySnapshot;
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
  } catch (e) {
    console.warn("Error fetching messages (timeout or fail), returning empty list", e);
    return [];
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export async function markMessageAsRead(messageId: string) {
  const ref = doc(db, MESSAGES_COL, messageId);
  await updateDoc(ref, { read: true });
}

/** Notificaciones */
export async function createNotification(data: Omit<Notification, 'id' | 'createdAt' | 'read'>) {
  const now = new Date();
  const docData = {
    ...data,
    createdAt: now,
    read: false,
  };
  const ref = collection(db, NOTIFICATIONS_COL);
  const docRef = await addDoc(ref, docData);
  return { id: docRef.id, ...docData } as Notification;
}

export async function getNotifications(filters?: { read?: boolean }) {
  if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) return [];

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const ref = collection(db, NOTIFICATIONS_COL);
    let q = query(ref, orderBy('createdAt', 'desc'));

    if (filters?.read !== undefined) {
      q = query(q, where('read', '==', filters.read));
    }

    const timeoutPromise = new Promise<QuerySnapshot>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Firestore notifications timeout')), FIRESTORE_TIMEOUT_MS);
    });

    const snap = await Promise.race([getDocs(q), timeoutPromise]) as QuerySnapshot;
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notification));
  } catch (e) {
    console.warn("Error fetching notifications (timeout or fail), returning empty list", e);
    return [];
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export async function markNotificationAsRead(notificationId: string) {
  const ref = doc(db, NOTIFICATIONS_COL, notificationId);
  await updateDoc(ref, { read: true });
}
