import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { NavigationSchema, DEFAULT_NAVIGATION, type Navigation } from '@/libs/schemas/navigation/nav.schema';

const NAV_DOC_ID = 'navigation';

export async function getNavigation(): Promise<Navigation> {
  try {
    const docRef = doc(db, 'site_config', NAV_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) return DEFAULT_NAVIGATION;

    return NavigationSchema.parse(docSnap.data());
  } catch (error) {
    console.warn("Failed to fetch navigation from Firestore, returning fallback", error);
    return DEFAULT_NAVIGATION;
  }
}

export async function saveNavigation(navigation: Navigation): Promise<void> {
  const validated = NavigationSchema.parse(navigation);
  const docRef = doc(db, 'site_config', NAV_DOC_ID);
  await setDoc(docRef, validated);
}
