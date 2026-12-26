import { collection, getCountFromServer } from 'firebase/firestore';
import { db } from '@/firebase/client';

export async function getStats() {
  if (import.meta.env.SSR && !import.meta.env.PUBLIC_FIREBASE_API_KEY) {
    return { users: 0, projects: 0, articles: 0, appointments: 0 };
  }
  const usersRef = collection(db, 'users');
  const projectsRef = collection(db, 'projects');
  const articlesRef = collection(db, 'articles');
  const appointmentsRef = collection(db, 'appointments');

  const [usersSnap, projectsSnap, articlesSnap, appointmentsSnap] = await Promise.all([
    getCountFromServer(usersRef),
    getCountFromServer(projectsRef),
    getCountFromServer(articlesRef),
    getCountFromServer(appointmentsRef),
  ]);

  return {
    users: usersSnap.data().count,
    projects: projectsSnap.data().count,
    articles: articlesSnap.data().count,
    appointments: appointmentsSnap.data().count,
  };
}
