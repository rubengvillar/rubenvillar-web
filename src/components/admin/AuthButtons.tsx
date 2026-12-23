import { useState } from 'react';
import { auth } from '@/firebase/client';
import { signInWithPopup, signOut, GoogleAuthProvider } from 'firebase/auth';

interface Props {
  isLoggedIn: boolean;
}

export default function AuthButtons({ isLoggedIn }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      const idToken = await result.user.getIdToken();
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if (!res.ok) throw new Error('No se pudo crear la sesión');
      window.location.href = '/admin';
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      await fetch('/api/auth/session', { method: 'DELETE' });
      window.location.href = '/admin/login';
    } finally {
      setLoading(false);
    }
  };

  if (isLoggedIn) {
    return (
      <button
        onClick={handleLogout}
        disabled={loading}
        className="w-full text-left p-2 rounded hover:bg-destructive/10 hover:text-destructive transition-colors text-sm text-muted-foreground"
      >
        {loading ? 'Cerrando sesión...' : 'Cerrar sesión'}
      </button>
    );
  }

  return (
    <div className="space-y-2">
      {error && <p className="text-xs text-destructive">{error}</p>}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
      >
        {loading ? 'Iniciando sesión...' : 'Iniciar sesión con Google'}
      </button>
    </div>
  );
}
