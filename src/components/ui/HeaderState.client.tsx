import { auth } from '@/firebase/client';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import AuthButtons from '@/components/admin/AuthButtons';

export default function HeaderState() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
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
          className="text-sm text-primary hover:text-primary/90 transition-colors hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 hover:pointer"
        >
          Iniciar sesión
        </button>
      )}
    </div>
  );
}
