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
  // En entorno de build (prerender), Firestore no siempre es alcanzable
  if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
    console.warn(`ADVERTENCIA: API Key no encontrada durante el build. Retornando null para página ${pageId}.`);
    return null;
  }

  const docRef = doc(db, CONTENT_COL, pageId);
  const snap = await getDoc(docRef);
  return snap.exists() ? (snap.data() as Page) : null;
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
