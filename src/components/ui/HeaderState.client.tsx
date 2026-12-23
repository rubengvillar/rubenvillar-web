import { auth } from '@/firebase/client';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import AuthButtons from '@/components/admin/AuthButtons';

export default function HeaderState() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, [auth]);

  return (
    <div className="flex items-center gap-4">
      {isLoggedIn ? (
        <AuthButtons isLoggedIn={isLoggedIn} />
      ) : (
        <button
          onClick={() => window.location.href = '/admin/login'}
          className="text-sm text-primary hover:text-primary/90 transition-colors"
        >
          Iniciar sesión
        </button>
      )}
    </div>
  );
}
