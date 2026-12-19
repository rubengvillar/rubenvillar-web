import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { NavigationSchema, type Navigation } from '@/libs/schemas/navigation/nav.schema';

const NAV_DOC_ID = 'navigation';

export async function getNavigation(): Promise<Navigation | null> {
  const docRef = doc(db, 'site_config', NAV_DOC_ID);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  return NavigationSchema.parse(docSnap.data());
}

export async function saveNavigation(navigation: Navigation): Promise<void> {
  const validated = NavigationSchema.parse(navigation);
  const docRef = doc(db, 'site_config', NAV_DOC_ID);
  await setDoc(docRef, validated);
}
