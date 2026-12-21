import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { z } from 'zod';
import { COMPONENT_REGISTRY } from '@/components/blocks/registry';

const CONTENT_COL = 'landing_pages';

// Definición del esquema de una página con bloques
export const PageSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  blocks: z.array(
    z.object({
      id: z.string(),
      type: z.enum(Object.keys(COMPONENT_REGISTRY) as [string, ...string[]]),
      props: z.record(z.string(), z.any()),
    })
  ),
});

export type Page = z.infer<typeof PageSchema>;

export async function getPageContent(pageId: string) {
  const docRef = doc(db, CONTENT_COL, pageId);
  const snap = await getDoc(docRef);
  return snap.exists() ? (snap.data() as Page) : null;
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
