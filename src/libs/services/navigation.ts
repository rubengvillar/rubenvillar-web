import { doc, getDoc, setDoc, type DocumentSnapshot } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { NavigationSchema, DEFAULT_NAVIGATION, type Navigation, type NavItem } from '@/libs/schemas/navigation/nav.schema';

const NAV_DOC_ID = 'navigation';
const FIRESTORE_TIMEOUT_MS = 5000;

function migrateNavItem(item: any): NavItem {
  return {
    id: item.id || Math.random().toString(36).slice(2, 11),
    label: item.label || '',
    href: item.href || '',
    icon: item.icon,
    children: Array.isArray(item.children) ? item.children.map(migrateNavItem) : [],
    isExternal: item.isExternal ?? false,
    requiredRole: item.requiredRole,
    variant: item.variant || 'link',
  };
}

export async function getNavigation(): Promise<Navigation> {
  // En entorno de build (prerender), Firestore no siempre es alcanzable o seguro
  if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
    console.warn("ADVERTENCIA: API Key no encontrada durante el build. Retornando navegación por defecto.");
    return DEFAULT_NAVIGATION;
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const docRef = doc(db, 'site_config', NAV_DOC_ID);
    const timeoutPromise = new Promise<DocumentSnapshot>((_, reject) => {
      timeoutId = setTimeout(
        () => reject(new Error('Firestore request timed out')),
        FIRESTORE_TIMEOUT_MS,
      );
    });
    const docSnap = await Promise.race([getDoc(docRef), timeoutPromise]);
    if (timeoutId !== undefined) clearTimeout(timeoutId);

    if (!docSnap.exists()) return DEFAULT_NAVIGATION;
    
    const data = docSnap.data();
    // Acceso seguro a propiedad 'items'
    const rawItems = (data as any)['items'];
    const items = Array.isArray(rawItems) ? rawItems.map(migrateNavItem) : DEFAULT_NAVIGATION.items;
    
    return NavigationSchema.parse({ items });
  } catch (error) {
    console.warn("Failed to fetch navigation from Firestore, returning fallback", error);
    if (timeoutId !== undefined) clearTimeout(timeoutId);
    return DEFAULT_NAVIGATION;
  }
}

export async function saveNavigation(navigation: Navigation): Promise<void> {
  const validated = NavigationSchema.parse(navigation);
  const docRef = doc(db, 'site_config', NAV_DOC_ID);
  await setDoc(docRef, validated);
}
