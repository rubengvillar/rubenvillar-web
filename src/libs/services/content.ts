import { collection, doc, getDoc, getDocs, setDoc, updateDoc, addDoc, deleteDoc, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { LandingPageSchema, type LandingPage } from '@/libs/schemas/landing/landing.schema';
import { createKVService } from '@/libs/cloudflare/kv';

const CONTENT_COL = 'landing_pages';
const CACHE_TTL = 60 * 60; // 1 hora de caché para páginas estáticas

export async function getPageContent(pageId: string, kvBinding?: KVNamespace) {
  const cache = kvBinding ? createKVService(kvBinding) : null;
  const cacheKey = `landing:${pageId}`;

  if (cache) {
    const cached = await cache.get<LandingPage>(cacheKey);
    if (cached) return cached;
  }

  try {
    if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
      return null;
    }

    const docRef = doc(db, CONTENT_COL, pageId);
    const snap = await getDoc(docRef);
    
    if (!snap.exists()) return null;

    let data = snap.data() as Record<string, any>;
    
    // Convertir Firestore Timestamps a Date
    const convertData = (obj: any): any => {
      if (obj === null || typeof obj !== 'object') return obj;
      if (obj.toDate && typeof obj.toDate === 'function') return obj.toDate();
      if (Array.isArray(obj)) return obj.map(convertData);
      return Object.keys(obj).reduce((acc: any, key: string) => {
        acc[key] = convertData(obj[key]);
        return acc;
      }, {});
    };
    data = convertData(data);
    
    // Migración de datos: convertir blocks antiguo a nuevo formato rows
    if (!data['rows'] && data['blocks']) {
      data['rows'] = [{
        id: 'migrated-row',
        columns: [{
          id: 'migrated-col',
          colSpan: 12,
          blocks: data['blocks']
        }]
      }];
      delete data['blocks'];
    }

    // Validación segura
    const result = LandingPageSchema.safeParse({ ...data, id: snap.id });
    
    if (!result.success) {
      console.error(`Error de validación Zod en página ${pageId}:`, result.error.format());
      return null; 
    }

    if (cache) {
      await cache.set(cacheKey, result.data, CACHE_TTL);
    }

    return result.data;
  } catch (error: any) {
    console.error(`Error detallado en getPageContent para ${pageId}:`, {
      message: error?.message,
      stack: error?.stack,
    });
    return null;
  }
}

export async function getAllPages(): Promise<LandingPage[]> {
  const snap = await getDocs(collection(db, CONTENT_COL));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LandingPage, 'id'>) }));
}

export async function savePageContent(page: LandingPage, kvBinding?: KVNamespace) {
  // Validar antes de guardar
  LandingPageSchema.parse(page);
  const docRef = doc(db, CONTENT_COL, page.id);
  await setDoc(docRef, { ...page, updatedAt: new Date() }, { merge: true });
  
  if (kvBinding) {
    await createKVService(kvBinding).delete(`landing:${page.id}`);
  }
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

export async function deletePage(pageId: string, kvBinding?: KVNamespace) {
    const docRef = doc(db, CONTENT_COL, pageId);
    await deleteDoc(docRef);
    if (kvBinding) {
        await createKVService(kvBinding).delete(`landing:${pageId}`);
    }
}

export async function createPage(page: LandingPage) {
    // Validar antes de guardar
    LandingPageSchema.parse(page);
    const docRef = doc(db, CONTENT_COL, page.id);
    await setDoc(docRef, { ...page, createdAt: new Date(), updatedAt: new Date() });
}

export async function updatePageRows(pageId: string, rows: LandingPage['rows'], kvBinding?: KVNamespace) {
  // Validar bloques antes de actualizar
  const docRef = doc(db, CONTENT_COL, pageId);
  await updateDoc(docRef, { rows, updatedAt: new Date() });
  if (kvBinding) {
    await createKVService(kvBinding).delete(`landing:${pageId}`);
  }
}
