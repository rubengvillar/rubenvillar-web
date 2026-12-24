import { auth } from '@/firebase/client';
import { signInWithPopup, signOut, GoogleAuthProvider, onAuthStateChanged, type User } from 'firebase/auth';
import { useEffect, useState } from 'react';

interface Props {
  title?: string;
  description?: string;
}

export default function AdminLoginIsland({
  title = 'Iniciar sesión',
  description = 'Accede a tu cuenta usando Google',
}: Props) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      const res = await fetch('/api/auth/session/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.details || errorData.error || 'No se pudo crear la sesión en el servidor');
      }
      
      const { user } = await res.json();
      setSuccess(true);
      
      // Redirección dinámica basada en el rol
      window.location.href = user.role === 'admin' ? '/admin/' : '/cliente/';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      await fetch('/api/auth/session', { method: 'DELETE' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-background border border-border rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
        <p className="text-muted-foreground mb-8">{description}</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg mb-6">
            <strong className="block text-sm font-semibold">Error</strong>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 px-4 py-3 rounded-lg mb-6">
            <h2 className="text-sm font-semibold">¡Inicio de sesión exitoso!</h2>
            <p className="text-xs">Redirigiendo...</p>
          </div>
        )}

        {currentUser ? (
          <div className="flex flex-col items-center gap-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Sesión iniciada como</p>
              <p className="font-medium text-foreground">{currentUser.email || currentUser.uid}</p>
            </div>
            <a
              href="/admin/"
              className="w-full text-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Ir al panel
            </a>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="w-full border border-border px-6 py-3 rounded-lg font-medium hover:bg-muted transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión con Google'}
          </button>
        )}
      </div>
    </div>
  );
}