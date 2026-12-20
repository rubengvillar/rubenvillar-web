import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';

const CONTENT_COL = 'landing_pages';

export async function getPageContent(pageId: string) {
  const docRef = doc(db, CONTENT_COL, pageId);
  const snap = await getDoc(docRef);
  return snap.exists() ? (snap.data() as any)['content'] : [];
}

export async function savePageContent(pageId: string, content: any[]) {
  const docRef = doc(db, CONTENT_COL, pageId);
  await setDoc(docRef, { content, updatedAt: new Date() }, { merge: true });
}
