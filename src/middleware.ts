import { defineMiddleware } from "astro:middleware";
import { jwtVerify, createRemoteJWKSet } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"));

const ADMIN_ROUTES = ["/admin", "/admin/"];
const CLIENT_ROUTES = ["/cliente", "/cliente/"];
const PUBLIC_ROUTES = ["/login", "/login/", "/api/auth/session", "/api/auth/session/"];

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  
  // Inyectar variables de entorno de Cloudflare en globalThis para que Firebase las lea
  // En Astro v6, intentamos obtener los bindings de forma segura.
  const firebaseVars = [
    'PUBLIC_FIREBASE_API_KEY',
    'PUBLIC_FIREBASE_AUTH_DOMAIN',
    'PUBLIC_FIREBASE_PROJECT_ID',
    'PUBLIC_FIREBASE_STORAGE_BUCKET',
    'PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
    'PUBLIC_FIREBASE_APP_ID'
  ];

  try {
    // Intentar obtener de context.runtime.env (si no lanza el error de "removed")
    // O intentar obtener del objeto global que Cloudflare inyecta
    const runtime = (context as any).locals?.runtime;
    
    // NOTA: Si Astro v6 dice que se use 'cloudflare:workers', usualmente es para 
    // variables de entorno estándar. Aquí intentamos un acceso seguro.
    const env = runtime?.env || (globalThis as any);

    if (env) {
      firebaseVars.forEach(v => {
        if (env[v] && typeof env[v] === 'string') {
          (globalThis as any)[v] = env[v];
          // Intentar inyectar en import.meta.env para componentes que lo usen
          try {
             if (!(import.meta.env as any)[v]) {
               (import.meta.env as any)[v] = env[v];
             }
          } catch(e) {}
        }
      });
    }
  } catch (e) {
    // Silenciamos si falla el acceso a runtime.env para evitar bucles de error
  }

  // Si es una ruta pública o de la API de auth, permitir sin verificar sesión
  if (PUBLIC_ROUTES.includes(pathname)) {
    return next();
  }

  const token = context.cookies.get("session")?.value;
  const isAdminRoute = ADMIN_ROUTES.some(route => pathname.startsWith(route));
  const isClientRoute = CLIENT_ROUTES.some(route => pathname.startsWith(route));

  if (token) {
    try {
      const projectId = (globalThis as any).PUBLIC_FIREBASE_PROJECT_ID || import.meta.env.PUBLIC_FIREBASE_PROJECT_ID;
      
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: `https://securetoken.google.com/${projectId}`,
        audience: projectId,
      });

      context.locals.user = {
        uid: payload.sub as string,
        email: payload["email"] as string,
        role: ((payload["role"] as string) === 'admin' ? 'admin' : 'client'), 
      };

      // Si está en /admin y no es admin, redirigir al login o denegar
      if (isAdminRoute && context.locals.user.role !== 'admin') {
        return context.redirect("/login/");
      }

      return next();
    } catch {
      context.locals.user = undefined;
      if (isAdminRoute || isClientRoute) {
        return context.redirect("/login/?error=session-expired");
      }
      return next();
    }
  } else {
    context.locals.user = undefined;
    if (isAdminRoute || isClientRoute) {
      return context.redirect("/login/");
    }
    return next();
  }
});
