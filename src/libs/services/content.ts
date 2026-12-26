import { collection, doc, getDoc, getDocs, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { z } from 'zod';
import { COMPONENT_REGISTRY, type BlockType } from '@/components/blocks/registry';

const CONTENT_COL = 'landing_pages';

// Definición del esquema de una página con bloques
export const PageSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  requiredRole: z.enum(['public', 'client', 'admin']).optional(),
  blocks: z.array(
    z.object({
      id: z.string(),
      type: z.enum(Object.keys(COMPONENT_REGISTRY) as [BlockType, ...BlockType[]]),
      props: z.record(z.string(), z.any()),
    })
  ),
});

export type Page = z.infer<typeof PageSchema>;

export async function getPageContent(pageId: string) {
  try {
    // Si estamos en entorno de servidor y no hay variables de entorno, no intentamos conectar
    if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
      return null;
    }

    // timeoutPromise para evitar que Firestore bloquee el worker indefinidamente
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), 1000)
    );

    const docRef = doc(db, CONTENT_COL, pageId);
    const snap = (await Promise.race([getDoc(docRef), timeoutPromise])) as any;
    
    return snap.exists() ? (snap.data() as Page) : null;
  } catch (error) {
    console.error(`Error crítico cargando página ${pageId}:`, error);
    return null;
  }
}

export async function getAllPages(): Promise<Page[]> {
  const snap = await getDocs(collection(db, CONTENT_COL));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Page, 'id'>) }));
}

export async function savePageContent(page: Page) {
  // Validar antes de guardar
  PageSchema.parse(page);
  const docRef = doc(db, CONTENT_COL, page.id);
  await setDoc(docRef, { ...page, updatedAt: new Date() }, { merge: true });
}

export async function updatePageBlocks(pageId: string, blocks: Page['blocks']) {
  // Validar bloques antes de actualizar
  z.array(PageSchema.shape.blocks.element).parse(blocks);
  const docRef = doc(db, CONTENT_COL, pageId);
  await updateDoc(docRef, { blocks, updatedAt: new Date() });
}
