import { collection, doc, getDoc, getDocs, setDoc, updateDoc, addDoc, deleteDoc, query, orderBy, limit, where } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { LandingPageSchema, type LandingPage } from '@/libs/schemas/landing/landing.schema';
import { createKVService } from '@/libs/cloudflare/kv';

const CONTENT_COL = 'landing_pages';
const CACHE_TTL = 60 * 60; // 1 hora de caché para páginas estáticas

export async function getPageContent(pageId: string, kvBinding?: KVNamespace) {
  const cache = kvBinding ? createKVService(kvBinding) : null;
  const cacheKey = `landing:${pageId}`;

  if (cache) {
    try {
      const cached = await cache.get<LandingPage>(cacheKey);
      if (cached) return cached;
    } catch (e) {
      console.warn(`Error leyendo cache KV para ${pageId}:`, e);
    }
  }

  try {
    // NOTA: Firebase client SDK funciona en Workers solo si las secrets están configuradas
    // Si no hay API Key, intenta con KV directamente si está disponible
    if (!import.meta.env.PUBLIC_FIREBASE_API_KEY && kvBinding) {
      try {
        const cached = await cache.get<LandingPage>(cacheKey);
        if (cached) return cached;
      } catch (e) {
        console.warn(`Error leyendo cache KV para ${pageId}:`, e);
      }
      console.warn(`Firebase no configurado (missing PUBLIC_FIREBASE_API_KEY). Para usar Firestore, configura las secrets en Cloudflare Workers.`);
      return null;
    }

    const docRef = doc(db, CONTENT_COL, pageId);
    
    // Agregar timeout explícito para operaciones Firestore en Workers
    const fetchPromise = getDoc(docRef);
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000));
    
    const snap = await Promise.race([fetchPromise, timeoutPromise]);
    
    if (!snap) {
      console.warn(`Timeout al leer documento ${pageId} desde Firestore`);
      return null;
    }
    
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
      console.error(`Error de validación Zod en página ${pageId}:`, result.error);
      return null; 
    }

    if (cache) {
      try {
        await cache.set(cacheKey, result.data, CACHE_TTL);
      } catch (e) {
        console.warn(`Error escribiendo cache KV para ${pageId}:`, e);
      }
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

export async function getPageBySlug(slug: string, kvBinding?: KVNamespace) {
  const cache = kvBinding ? createKVService(kvBinding) : null;
  const cacheKey = `slug:${slug}`;

  if (cache) {
    try {
      const cached = await cache.get<LandingPage>(cacheKey);
      if (cached) return cached;
    } catch (e) {
      console.warn(`Error leyendo cache KV para slug ${slug}:`, e);
    }
  }

  try {
    if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
      return null;
    }

    const q = query(collection(db, CONTENT_COL), where('slug', '==', slug), limit(1));
    
    const fetchPromise = getDocs(q);
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000));
    
    const snap = await Promise.race([fetchPromise, timeoutPromise]);
    
    if (!snap || snap.empty) {
      console.warn(`No se encontró página con slug: ${slug}`);
      return null;
    }

    const doc = snap.docs[0];
    let data = doc.data() as Record<string, any>;
    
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

    const result = LandingPageSchema.safeParse({ ...data, id: doc.id });
    
    if (!result.success) {
      console.error(`Error de validación Zod en página con slug ${slug}:`, result.error);
      return null; 
    }

    if (cache) {
      try {
        await cache.set(cacheKey, result.data, CACHE_TTL);
      } catch (e) {
        console.warn(`Error escribiendo cache KV para slug ${slug}:`, e);
      }
    }

    return result.data;
  } catch (error: any) {
    console.error(`Error detallado en getPageBySlug para ${slug}:`, {
      message: error?.message,
      stack: error?.stack,
    });
    return null;
  }
}

export async function getAllPages(): Promise<LandingPage[]> {
  try {
    const fetchPromise = getDocs(collection(db, CONTENT_COL));
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000));
    
    const snap = await Promise.race([fetchPromise, timeoutPromise]);
    
    if (!snap) {
      console.warn('Timeout al leer todas las páginas desde Firestore');
      return [];
    }
    
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LandingPage, 'id'>) }));
  } catch (error) {
    console.error('Error en getAllPages:', error);
    return [];
  }
}

export async function savePageContent(page: LandingPage, kvBinding?: KVNamespace) {
  try {
    LandingPageSchema.parse(page);
    const docRef = doc(db, CONTENT_COL, page.id);
    await setDoc(docRef, { ...page, updatedAt: new Date() }, { merge: true });
    
    if (kvBinding) {
      try {
        await createKVService(kvBinding).delete(`landing:${page.id}`);
      } catch (e) {
        console.warn(`Error borrando cache para ${page.id}:`, e);
      }
    }
  } catch (error) {
    console.error('Error en savePageContent:', error);
    throw error;
  }
}

export async function savePageVersion(page: LandingPage) {
  try {
    LandingPageSchema.parse(page);
    const versionsCol = collection(db, CONTENT_COL, page.id, 'versions');
    await addDoc(versionsCol, { ...page, createdAt: new Date() });
  } catch (error) {
    console.error('Error en savePageVersion:', error);
    throw error;
  }
}

export async function getPageVersions(pageId: string): Promise<any[]> {
  try {
    const versionsCol = collection(db, CONTENT_COL, pageId, 'versions');
    const q = query(versionsCol, orderBy('createdAt', 'desc'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (error) {
    console.error(`Error en getPageVersions para ${pageId}:`, error);
    return [];
  }
}

export async function deletePageVersion(pageId: string, versionId: string) {
  try {
    const docRef = doc(db, CONTENT_COL, pageId, 'versions', versionId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error(`Error en deletePageVersion para ${pageId}/${versionId}:`, error);
    throw error;
  }
}

export async function deletePage(pageId: string, kvBinding?: KVNamespace) {
  try {
    const docRef = doc(db, CONTENT_COL, pageId);
    await deleteDoc(docRef);
    if (kvBinding) {
      try {
        await createKVService(kvBinding).delete(`landing:${pageId}`);
      } catch (e) {
        console.warn(`Error borrando cache KV para ${pageId}:`, e);
      }
    }
  } catch (error) {
    console.error(`Error en deletePage para ${pageId}:`, error);
    throw error;
  }
}

export async function createPage(page: LandingPage) {
  try {
    LandingPageSchema.parse(page);
    const docRef = doc(db, CONTENT_COL, page.id);
    await setDoc(docRef, { ...page, createdAt: new Date(), updatedAt: new Date() });
  } catch (error) {
    console.error('Error en createPage:', error);
    throw error;
  }
}

export async function updatePageRows(pageId: string, rows: LandingPage['rows'], kvBinding?: KVNamespace) {
  try {
    const docRef = doc(db, CONTENT_COL, pageId);
    await updateDoc(docRef, { rows, updatedAt: new Date() });
    if (kvBinding) {
      try {
        await createKVService(kvBinding).delete(`landing:${pageId}`);
      } catch (e) {
        console.warn(`Error borrando cache KV para ${pageId}:`, e);
      }
    }
  } catch (error) {
    console.error(`Error en updatePageRows para ${pageId}:`, error);
    throw error;
  }
}
