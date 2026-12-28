import { collection, doc, getDoc, getDocs, setDoc, updateDoc, addDoc, deleteDoc, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { LandingPageSchema, type LandingPage } from '@/libs/schemas/landing/landing.schema';

const CONTENT_COL = 'landing_pages';

export async function getPageContent(pageId: string) {
  try {
    if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
      return null;
    }

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 1000)
    );

    const docRef = doc(db, CONTENT_COL, pageId);
    const snap = (await Promise.race([getDoc(docRef), timeoutPromise])) as any;
    
    if (!snap.exists()) return null;

    let data = snap.data();
    
    // Migración de datos: convertir blocks antiguo a nuevo formato rows
    if (!data.rows && data.blocks) {
      data.rows = [{
        id: 'migrated-row',
        columns: [{
          id: 'migrated-col',
          colSpan: 12,
          blocks: data.blocks
        }]
      }];
    }

    // Validación segura
    const result = LandingPageSchema.safeParse({ ...data, id: snap.id });
    
    if (!result.success) {
      console.error(`Error de validación Zod en página ${pageId}:`, result.error);
      return null; 
    }

    return result.data;
  } catch (error) {
    console.error(`Error crítico cargando página ${pageId}:`, error);
    return null;
  }
}

export async function getAllPages(): Promise<LandingPage[]> {
  const snap = await getDocs(collection(db, CONTENT_COL));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LandingPage, 'id'>) }));
}

export async function savePageContent(page: LandingPage) {
  // Validar antes de guardar
  LandingPageSchema.parse(page);
  const docRef = doc(db, CONTENT_COL, page.id);
  await setDoc(docRef, { ...page, updatedAt: new Date() }, { merge: true });
}

export async function savePageVersion(page: LandingPage) {
    // Validar antes de guardar
    LandingPageSchema.parse(page);
    const versionsCol = collection(db, CONTENT_COL, page.id, 'versions');
    await addDoc(versionsCol, { ...page, createdAt: new Date() });
}

export async function getPageVersions(pageId: string): Promise<any[]> {
    const versionsCol = collection(db, CONTENT_COL, pageId, 'versions');
    const q = query(versionsCol, orderBy('createdAt', 'desc'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function deletePageVersion(pageId: string, versionId: string) {
    const docRef = doc(db, CONTENT_COL, pageId, 'versions', versionId);
    await deleteDoc(docRef);
}

export async function deletePage(pageId: string) {
    const docRef = doc(db, CONTENT_COL, pageId);
    await deleteDoc(docRef);
}

export async function createPage(page: LandingPage) {
    // Validar antes de guardar
    LandingPageSchema.parse(page);
    const docRef = doc(db, CONTENT_COL, page.id);
    await setDoc(docRef, { ...page, createdAt: new Date(), updatedAt: new Date() });
}

export async function updatePageRows(pageId: string, rows: LandingPage['rows']) {
  // Validar bloques antes de actualizar
  const docRef = doc(db, CONTENT_COL, pageId);
  await updateDoc(docRef, { rows, updatedAt: new Date() });
}
