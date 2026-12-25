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
    <div className="flex items-center gap-3">
      {isLoggedIn ? (
        <AuthButtons isLoggedIn={isLoggedIn} />
      ) : (
        <a
          href="/login/"
          className="text-sm font-medium text-primary hover:underline px-3 py-1.5 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Iniciar sesión
        </a>
      )}
    </div>
  );
}
