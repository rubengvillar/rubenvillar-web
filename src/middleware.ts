import { defineMiddleware } from "astro:middleware";
import { jwtVerify, createRemoteJWKSet } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"));

const ADMIN_ROUTES = ["/admin", "/admin/"];
const CLIENT_ROUTES = ["/cliente", "/cliente/"];
const PUBLIC_ROUTES = ["/login", "/login/", "/api/auth/session", "/api/auth/session/"];

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  
  // Inyectar variables de entorno de Cloudflare en import.meta.env si existen
  // Esto permite que el SDK de Firebase (client.ts) las encuentre en tiempo de ejecución
  const runtimeEnv = (context.locals as any).runtime?.env;
  if (runtimeEnv) {
    const firebaseVars = [
      'PUBLIC_FIREBASE_API_KEY',
      'PUBLIC_FIREBASE_AUTH_DOMAIN',
      'PUBLIC_FIREBASE_PROJECT_ID',
      'PUBLIC_FIREBASE_STORAGE_BUCKET',
      'PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
      'PUBLIC_FIREBASE_APP_ID'
    ];
    
    firebaseVars.forEach(v => {
      if (runtimeEnv[v]) {
        (import.meta.env as any)[v] = runtimeEnv[v];
        // También inyectar en globalThis para que módulos que lean de forma global lo encuentren
        (globalThis as any)[v] = runtimeEnv[v];
      }
    });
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
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: `https://securetoken.google.com/${import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"]}`,
        audience: import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"],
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
