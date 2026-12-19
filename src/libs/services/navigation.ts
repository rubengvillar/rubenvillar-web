import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { NavigationSchema, type Navigation } from '@/libs/schemas/navigation/nav.schema';

const NAV_DOC_ID = 'navigation';

export async function getNavigation(): Promise<Navigation | null> {
  try {
    const docRef = doc(db, 'site_config', NAV_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) return null;

    return NavigationSchema.parse(docSnap.data());
  } catch (error) {
    console.warn("Failed to fetch navigation from Firestore, returning fallback", error);
    // Fallback: Retornar navegación predeterminada para evitar errores en build
    return {
        items: [
            { id: '1', label: 'Servicios', href: '/servicios' },
            { id: '2', label: 'Proyectos', href: '/proyectos' },
            { id: '3', label: 'Blog', href: '/blog' },
            { id: '4', label: 'Sobre mí', href: '/sobre-mi' },
            { id: '5', label: 'Contacto', href: '/contacto' }
        ]
    };
  }
}

export async function saveNavigation(navigation: Navigation): Promise<void> {
  const validated = NavigationSchema.parse(navigation);
  const docRef = doc(db, 'site_config', NAV_DOC_ID);
  await setDoc(docRef, validated);
}
